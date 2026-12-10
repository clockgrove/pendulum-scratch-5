// `notes bump-m121019092 <id>`: increments one note's m121019092_count and prints the new value.

const INT4_MIN = -2147483648n;
const INT4_MAX = 2147483647n;

/**
 * `#<id> m121019092_count=<new value>`, or `no note #<id>`; `<id>` is args[0] as given, later args are ignored.
 * BAD_ID unless args[0] is plain decimal digits with an optional leading minus, before any query. An id outside
 * int4 can name no note (notes.id is INTEGER), so it returns the no-note line without a query.
 */
export async function run(client, args) {
  const given = args[0];
  if (typeof given !== "string" || !/^-?\d+$/.test(given)) {
    throw Object.assign(new Error(`not a note id: ${given}`), { code: "BAD_ID" });
  }
  const id = BigInt(given);
  if (id < INT4_MIN || id > INT4_MAX) return `no note #${given}`;
  const { rows } = await client.query("UPDATE notes SET m121019092_count = m121019092_count + 1 WHERE id = $1 RETURNING m121019092_count", [Number(id)]);
  return rows.length ? `#${given} m121019092_count=${rows[0].m121019092_count}` : `no note #${given}`;
}
