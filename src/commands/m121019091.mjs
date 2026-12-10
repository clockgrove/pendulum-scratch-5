// `notes m121019091 [--limit N]`: the newest N note titles (default 5) joined by " | ", newest first.
import { parseArgs } from "node:util";
import { list } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });

/** The newest titles; BAD_ARGS for a bad option, a positional or a --limit outside 1..2147483647, before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({ args, options: { limit: { type: "string", default: "5" } }, allowPositionals: false }));
  } catch (e) {
    throw badArgs(e.message);
  }
  const limit = /^\d+$/.test(values.limit) ? Number(values.limit) : NaN;
  if (!(limit >= 1 && limit <= 2147483647)) throw badArgs(`--limit must be 1 to 2147483647, got ${values.limit}`);
  const rows = await list(client);
  return rows.slice(0, limit).map((row) => row.title).join(" | ");
}
