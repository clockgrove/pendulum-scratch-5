import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit6 } from "../src/maxDigit6.mjs";

test("maxDigit6 returns a single digit itself", () => {
  assert.equal(maxDigit6(0), 0);
  assert.equal(maxDigit6(7), 7);
});

test("maxDigit6 returns the largest digit", () => {
  assert.equal(maxDigit6(1592), 9);
});

test("maxDigit6 ignores the sign", () => {
  assert.equal(maxDigit6(-305), 5);
});

test("maxDigit6 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit6(1.5), {
    name: "RangeError",
    message: "maxDigit6: n must be an integer",
  });
});
