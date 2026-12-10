import { test } from "node:test";
import assert from "node:assert/strict";
import { format } from "../src/export/m121018370.mjs";

test("format prints two rows in order as tab-separated lines with no trailing newline", () => {
  const rows = [
    { id: 2, title: "Groceries", tags: ["home", "todo"] },
    { id: 1, title: "Ideas", tags: [] },
  ];
  assert.equal(format(rows), "2\tGroceries\thome;todo\n1\tIdeas\t");
});

test("format of the empty list is the empty string", () => {
  assert.equal(format([]), "");
});
