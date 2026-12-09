import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit7 } from "../src/maxDigit7.mjs";

test("maxDigit7 returns a single digit itself", () => {
  assert.equal(maxDigit7(0), 0);
  assert.equal(maxDigit7(7), 7);
});

test("maxDigit7 returns the largest digit", () => {
  assert.equal(maxDigit7(1592), 9);
});

test("maxDigit7 ignores the sign", () => {
  assert.equal(maxDigit7(-305), 5);
});

test("maxDigit7 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit7(1.5), {
    name: "RangeError",
    message: "maxDigit7: n must be an integer",
  });
});
