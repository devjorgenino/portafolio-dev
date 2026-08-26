# Graph Report - .  (2026-08-26)

## Corpus Check
- 86 files · ~315,727 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 75 nodes · 48 edges · 3 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 46 · calls: 2


## Input Scope
- Requested: auto
- Resolved: committed (source: cli)
- Included files: 86 · Candidates: 96
- Excluded: 7 untracked · 60003 ignored · 0 sensitive · 0 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.
## God Nodes (most connected - your core abstractions)
1. `unwrap()` - 3 edges
2. `extractAstText()` - 2 edges
3. `isAstNode()` - 2 edges
4. `messageContext` - 1 edges
5. `rateHits` - 1 edges
6. `ContactPayload` - 1 edges
7. `WordStyle` - 1 edges
8. `WordItem` - 1 edges
9. `ProjectItem` - 1 edges
10. `ExperienceItem` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities

### Community 3 - "Community 3"
Cohesion: 0.47
Nodes (4): extractAstText(), isAstNode(), messageContext, unwrap()

### Community 5 - "Community 5"
Cohesion: 0.33
Nodes (5): ExperienceItem, ProjectItem, TestimonialItem, WordItem, WordStyle

### Community 6 - "Community 6"
Cohesion: 0.50
Nodes (2): ContactPayload, rateHits

## Knowledge Gaps
- **8 isolated node(s):** `messageContext`, `rateHits`, `ContactPayload`, `WordStyle`, `WordItem` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Community 6`** (2 nodes): `ContactPayload`, `rateHits`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `messageContext`, `rateHits`, `ContactPayload` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._