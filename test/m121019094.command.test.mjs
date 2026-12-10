import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019094.mjs";

// No database: each case throws before any query, so the client is null.
const cases = [
  ["a missing --tag", ["--embedding", "1,2,3"]],
  ["an empty --tag", ["--tag", "", "--embedding", "1,2,3"]],
  ["a missing --embedding", ["--tag", "t"]],
  ["the embedding 1,2", ["--tag", "t", "--embedding", "1,2"]],
  ["--embedding -1,2,3 (ambiguous to parseArgs)", ["--tag", "t", "--embedding", "-1,2,3"]],
  ["an embedding number above 3.4e38", ["--tag", "t", "--embedding", `1,2,${"4".padEnd(40, "0")}`]],
  ["an embedding in exponent form", ["--tag", "t", "--embedding", "1,2,1e3"]],
  ["--k 0", ["--tag", "t", "--embedding", "1,2,3", "--k", "0"]],
  ["--k above 2147483647", ["--tag", "t", "--embedding", "1,2,3", "--k", "2147483648"]],
  ["--k not plain digits", ["--tag", "t", "--embedding", "1,2,3", "--k", "2.0"]],
  ["an option with no value", ["--tag", "t", "--embedding"]],
  ["an unknown option", ["--tag", "t", "--embedding", "1,2,3", "--near"]],
  ["a positional argument", ["--tag", "t", "--embedding", "1,2,3", "extra"]],
];

for (const [name, args] of cases) {
  test(`notes m121019094: BAD_ARGS for ${name}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}

test("notes m121019094: a valid --embedding=-1,2,3 reaches the query", async () => {
  const seen = [];
  const client = { query: async (sql, params) => (seen.push(params), { rows: [] }) };
  assert.equal(await run(client, ["--tag", "t", "--embedding=-1,2,3", "--k", "2147483647"]), "");
  assert.deepEqual(seen, [["[-1,2,3]", "t", 2147483647]]);
});
