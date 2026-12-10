import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/m121019094.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("m121019094: tagged notes nearest first, ties by id, untagged and embedding-less notes left out, k caps the rows", async (t) => {
  const client = await freshSchema(t);
  await add(client, { title: "untagged nearer", tags: ["other"], embedding: [0, 0, 0] });
  const far = await add(client, { title: "far", tags: ["work"], embedding: [3, 4, 0] });
  const near = await add(client, { title: "near", tags: ["x", "work"], embedding: [1, 0, 0] });
  const tie = await add(client, { title: "tie", tags: ["work"], embedding: [0, 1, 0] });
  await add(client, { title: "no embedding", tags: ["work"] });
  assert.equal(await run(client, ["--tag", "work", "--embedding", "0,0,0"]), `#${near.id} near (1.000)\n#${tie.id} tie (1.000)\n#${far.id} far (5.000)`);
  assert.equal(await run(client, ["--tag", "work", "--embedding", "0,0,0", "--k", "1"]), `#${near.id} near (1.000)`);
  assert.equal(await run(client, ["--tag", "work", "--embedding=-1,0,0", "--k", "10"]), `#${tie.id} tie (1.414)\n#${near.id} near (2.000)\n#${far.id} far (5.657)`);
  assert.equal(await run(client, ["--tag", "none", "--embedding", "0,0,0"]), "");
});
