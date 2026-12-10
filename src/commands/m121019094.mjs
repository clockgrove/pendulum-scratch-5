// `notes m121019094 --tag T --embedding 1,2,3 [--k N]`: the k notes carrying tag T nearest the embedding (default 3), one line each.
import { parseArgs } from "node:util";
import { vectorText } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });

const NUMBER = /^-?\d+(\.\d+)?$/;
// pgvector stores float4: a larger magnitude is a database error, so it is refused here.
const FLOAT4_MAX = 3.4e38;
const INT4_MAX = 2147483647;

/** The checked `{ tag, embedding, k }`; BAD_ARGS for anything else. */
function parse(args) {
  let values;
  try {
    ({ values } = parseArgs({ args, strict: true, allowPositionals: false, options: { tag: { type: "string" }, embedding: { type: "string" }, k: { type: "string", default: "3" } } }));
  } catch (e) {
    throw badArgs(e.message);
  }
  if (!values.tag) throw badArgs("--tag is required");
  if (!values.embedding) throw badArgs("--embedding is required");
  const parts = values.embedding.split(",");
  if (parts.length !== 3 || !parts.every((p) => NUMBER.test(p) && Math.abs(Number(p)) <= FLOAT4_MAX)) {
    throw badArgs("--embedding must be three comma-separated numbers within the float4 range");
  }
  if (!/^\d+$/.test(values.k) || Number(values.k) < 1 || Number(values.k) > INT4_MAX) {
    throw badArgs(`--k must be a whole number from 1 to ${INT4_MAX}`);
  }
  return { tag: values.tag, embedding: parts.map(Number), k: Number(values.k) };
}

/** `#<id> <title> (<distance to 3 places>)` lines for notes tagged `--tag`, nearest first then by id; BAD_ARGS before any query. */
export async function run(client, args) {
  const { tag, embedding, k } = parse(args);
  const sql = "SELECT id, title, embedding <-> $1::vector AS distance FROM notes WHERE embedding IS NOT NULL AND $2 = ANY(tags) ORDER BY distance, id LIMIT $3";
  const { rows } = await client.query(sql, [vectorText(embedding), tag, k]);
  return rows.map((r) => `#${r.id} ${r.title} (${r.distance.toFixed(3)})`).join("\n");
}
