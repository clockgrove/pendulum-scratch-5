import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit3 } from "../src/maxDigit3.mjs";

test("maxDigit3 returns a single digit itself", () => {
  assert.equal(maxDigit3(0), 0);
  assert.equal(maxDigit3(7), 7);
});

test("maxDigit3 returns the largest digit", () => {
  assert.equal(maxDigit3(1592), 9);
});

test("maxDigit3 ignores the sign", () => {
  assert.equal(maxDigit3(-305), 5);
});

test("maxDigit3 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit3(1.5), RangeError);
});
