/**
 * Graphify build script — full pipeline for Nuxt portfolio project.
 * Detects, extracts (AST), builds, clusters, and reports the knowledge graph.
 *
 * Usage:
 *   node scripts/graphify-build.mjs
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const STATE_DIR = resolve(ROOT, ".graphify");

// Ensure state directory exists
mkdirSync(STATE_DIR, { recursive: true });

async function main() {
  console.log("🚀 Graphify — building knowledge graph...\n");

  // ── Step 1: Detect files ──────────────────────────────────────────────
  console.log("📁 Step 1: Detecting files...");
  execSync(
    `npx graphify detect "${ROOT}" --scope auto --out "${STATE_DIR}/.graphify_detect.json"`,
    { cwd: ROOT, stdio: "inherit" }
  );
  const detect = JSON.parse(
    readFileSync(`${STATE_DIR}/.graphify_detect.json`, "utf-8")
  );

  const { total_files, total_words, files } = detect;
  console.log(`\n📊 Corpus: ${total_files} files · ~${total_words} words`);
  for (const [type, list] of Object.entries(files || {})) {
    if (list?.length) console.log(`  ${type}: ${list.length} files`);
  }

  // ── Step 2: AST Extraction ────────────────────────────────────────────
  console.log("\n🔧 Step 2: AST extraction...");
  const { collectFiles, extract } = await import("@sentropic/graphify");

  let codeFiles = [];
  for (const f of files.code || []) {
    codeFiles = codeFiles.concat(collectFiles(f));
  }

  let astResult = { nodes: [], edges: [], hyperedges: [], input_tokens: 0, output_tokens: 0 };
  if (codeFiles.length > 0) {
    astResult = await extract(codeFiles);
    // Filter edges to only those whose target exists as a node in the AST
    const nodeIds = new Set(astResult.nodes.map((n) => n.id));
    astResult.edges = astResult.edges.filter(
      (e) => nodeIds.has(e.source) && nodeIds.has(e.target)
    );
    writeFileSync(
      `${STATE_DIR}/.graphify_ast.json`,
      JSON.stringify(astResult, null, 2)
    );
    console.log(`  ✓ AST: ${astResult.nodes.length} nodes, ${astResult.edges.length} edges`);
  } else {
    console.log("  ⚠ No code files found — skipping AST extraction");
  }

  // ── Step 3: Build graph, cluster, report ──────────────────────────────
  console.log("\n🏗️  Step 3: Building graph...");
  const { buildFromJson, cluster, scoreAll, godNodes, surprisingConnections, suggestQuestions, generateReport, toJson } =
    await import("@sentropic/graphify");

  const extraction = {
    nodes: astResult.nodes,
    edges: astResult.edges,
    hyperedges: astResult.hyperedges || [],
    input_tokens: astResult.input_tokens || 0,
    output_tokens: astResult.output_tokens || 0,
  };

  const G = buildFromJson(extraction);

  if (G.order === 0) {
    console.error("❌ Graph is empty — extraction produced no nodes.");
    process.exit(1);
  }

  const communities = cluster(G);
  const cohesion = scoreAll(G, communities);
  const tokens = { input: extraction.input_tokens, output: extraction.output_tokens };
  const gods = godNodes(G);
  const surprises = surprisingConnections(G, communities);
  const labels = new Map(
    Array.from(communities.keys(), (cid) => [cid, "Community " + cid])
  );
  const questions = suggestQuestions(G, communities, labels);

  const report = generateReport(
    G, communities, cohesion, labels, gods, surprises, detect, tokens, ".",
    { suggestedQuestions: questions }
  );

  writeFileSync(`${STATE_DIR}/GRAPH_REPORT.md`, report);
  toJson(G, communities, `${STATE_DIR}/graph.json`);

  const analysis = {
    communities: Object.fromEntries(
      Array.from(communities.entries(), ([k, v]) => [String(k), v])
    ),
    cohesion: Object.fromEntries(
      Array.from(cohesion.entries(), ([k, v]) => [String(k), v])
    ),
    gods,
    surprises,
    questions,
  };
  writeFileSync(
    `${STATE_DIR}/.graphify_analysis.json`,
    JSON.stringify(analysis, null, 2)
  );

  console.log(`\n✅ Done! ${G.order} nodes, ${G.size} edges, ${communities.size} communities`);
  console.log(`📄 Report: .graphify/GRAPH_REPORT.md`);
  console.log(`📊 Graph:  .graphify/graph.json`);
}

main().catch((err) => {
  console.error("❌ Build failed:", err);
  process.exit(1);
});