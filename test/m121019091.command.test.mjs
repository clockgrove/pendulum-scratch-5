import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019091.mjs";

// No database: each case throws before any query, so the client is null.
const cases = {
  "--limit 0": ["--limit", "0"],
  "--limit 1e1": ["--limit", "1e1"],
  "--limit +5": ["--limit", "+5"],
  "--limit 5.0": ["--limit", "5.0"],
  "--limit ' 5'": ["--limit", " 5"],
  "--limit 2147483648": ["--limit", "2147483648"],
  "--limit with no value": ["--limit"],
  "an unknown option": ["--max", "3"],
  "a positional argument": ["3"],
};

for (const [name, args] of Object.entries(cases)) {
  test(`notes m121019091: BAD_ARGS for ${name}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}
