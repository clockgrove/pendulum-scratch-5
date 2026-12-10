import assert from "node:assert/strict";
import { test } from "node:test";
import { check, code } from "../src/rules/m121019093.mjs";

test("m121019093: the word in any case breaks it", () => {
  assert.equal(code, "M121019093");
  assert.equal(check({ title: "about m121019093 today" }), "title contains m121019093");
  assert.equal(check({ title: "M121019093" }), "title contains m121019093");
  assert.equal(check({ title: "a\tm121019093\nb" }), "title contains m121019093");
});

test("m121019093: a longer word, punctuation or a missing title passes", () => {
  assert.equal(check({ title: "xm121019093y" }), null);
  assert.equal(check({ title: "m121019093." }), null);
  assert.equal(check({ title: "plain" }), null);
  assert.equal(check({}), null);
  assert.equal(check({ title: 42 }), null);
});
