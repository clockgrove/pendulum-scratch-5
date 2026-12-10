import assert from "node:assert/strict";
import { test } from "node:test";
import { format } from "../src/export/m121019090.mjs";

const rows = [
  { id: 2, title: "second", tags: [] },
  { id: 1, title: "first", tags: ["x", "y"] },
];

test("m121019090: tab-separated lines, tags joined by ';', no trailing newline", () => {
  assert.equal(format(rows), "2\tsecond\t\n1\tfirst\tx;y");
  assert.equal(format([]), "");
});
