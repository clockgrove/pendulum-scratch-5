import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/bump-m121019092.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

const count = async (client, id) => (await client.query("SELECT m121019092_count FROM notes WHERE id = $1", [id])).rows[0].m121019092_count;

test("bump-m121019092: a new note starts at 0 and two bumps give 2", async (t) => {
  const client = await freshSchema(t);
  const { id } = await add(client, { title: "counted" });
  assert.equal(await count(client, id), 0);
  assert.equal(await run(client, [String(id)]), `#${id} m121019092_count=1`);
  assert.equal(await run(client, [String(id), "ignored"]), `#${id} m121019092_count=2`);
  assert.equal(await count(client, id), 2);
});

test("bump-m121019092: an unknown id and an id outside int4 give the no-note line", async (t) => {
  const client = await freshSchema(t);
  assert.equal(await run(client, ["999"]), "no note #999");
  assert.equal(await run(client, ["2147483648"]), "no note #2147483648");
});

test("bump-m121019092: BAD_ID for a missing id and for 1e2", async (t) => {
  const client = await freshSchema(t);
  await assert.rejects(run(client, []), { code: "BAD_ID" });
  await assert.rejects(run(client, ["1e2"]), { code: "BAD_ID" });
});
