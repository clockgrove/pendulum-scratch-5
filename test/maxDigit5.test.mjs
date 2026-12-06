import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit5 } from "../src/maxDigit5.mjs";

test("maxDigit5 returns a single digit itself", () => {
  assert.equal(maxDigit5(0), 0);
  assert.equal(maxDigit5(7), 7);
});

test("maxDigit5 returns the largest digit", () => {
  assert.equal(maxDigit5(1592), 9);
});

test("maxDigit5 ignores the sign", () => {
  assert.equal(maxDigit5(-305), 5);
});

test("maxDigit5 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit5(1.5), {
    name: "RangeError",
    message: "maxDigit5: n must be an integer",
  });
});
