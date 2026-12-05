import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit4 } from "../src/maxDigit4.mjs";

test("maxDigit4 returns a single digit itself", () => {
  assert.equal(maxDigit4(0), 0);
  assert.equal(maxDigit4(7), 7);
});

test("maxDigit4 returns the largest digit", () => {
  assert.equal(maxDigit4(1592), 9);
});

test("maxDigit4 ignores the sign", () => {
  assert.equal(maxDigit4(-305), 5);
});

test("maxDigit4 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit4(1.5), RangeError);
});
