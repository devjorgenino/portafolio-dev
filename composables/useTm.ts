import { useI18n } from "vue-i18n";

/**
 * Unwraps a message value that may be a raw string, a compiled message
 * function, or an intlify message AST node, into a plain serializable value.
 *
 * @nuxtjs/i18n v10 precompiles locale files with @intlify/unplugin-vue-i18n,
 * so message values inside arrays/objects may be compiled functions or AST
 * nodes instead of plain strings. `tm()` returns them as-is, which breaks
 * rendering (`{{ }}` stringifies them). This wrapper normalizes them.
 */
function unwrap(value: unknown, seen = new WeakSet<object>()): unknown {
  // Compiled message function: evaluate it with an empty context.
  if (typeof value === "function") {
    try {
      return unwrap((value as (ctx: unknown) => unknown)({}), seen);
    } catch {
      return value;
    }
  }
  if (value == null || typeof value !== "object") {
    return value;
  }
  if (seen.has(value)) {
    return value;
  }
  seen.add(value);

  // intlify ResourceNode (AST): `source` holds the original message text.
  const record = value as Record<string, unknown>;
  if (
    typeof record.type === "number" &&
    typeof record.source === "string" &&
    "body" in record
  ) {
    return record.source;
  }

  if (Array.isArray(value)) {
    return value.map((item) => unwrap(item, seen));
  }

  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(record)) {
    out[key] = unwrap(val, seen);
  }
  return out;
}

/**
 * Safe replacement for `tm()` that guarantees plain string/array/object
 * values, even when the underlying messages were precompiled by
 * @intlify/unplugin-vue-i18n (functions or AST nodes).
 */
export function useTm() {
  const { tm } = useI18n();
  return (key: string): unknown => unwrap(tm(key));
}