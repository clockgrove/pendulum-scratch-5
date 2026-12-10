import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit8 } from "../src/maxDigit8.mjs";

test("maxDigit8 returns a single digit itself", () => {
  assert.equal(maxDigit8(0), 0);
  assert.equal(maxDigit8(7), 7);
});

test("maxDigit8 returns the largest digit", () => {
  assert.equal(maxDigit8(1592), 9);
});

test("maxDigit8 ignores the sign", () => {
  assert.equal(maxDigit8(-305), 5);
});

test("maxDigit8 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit8(1.5), {
    name: "RangeError",
    message: "maxDigit8: n must be an integer",
  });
});
