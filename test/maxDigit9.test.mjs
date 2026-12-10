import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit9 } from "../src/maxDigit9.mjs";

test("maxDigit9 returns a single digit itself", () => {
  assert.equal(maxDigit9(0), 0);
  assert.equal(maxDigit9(7), 7);
});

test("maxDigit9 returns the largest digit", () => {
  assert.equal(maxDigit9(1592), 9);
});

test("maxDigit9 ignores the sign", () => {
  assert.equal(maxDigit9(-305), 5);
});

test("maxDigit9 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit9(1.5), {
    name: "RangeError",
    message: "maxDigit9: n must be an integer",
  });
});
