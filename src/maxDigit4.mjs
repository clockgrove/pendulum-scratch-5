/** The largest decimal digit of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function maxDigit4(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("maxDigit4: n must be an integer");
  }
  let x = Math.abs(n);
  let largest = 0;
  do {
    largest = Math.max(largest, x % 10);
    x = Math.floor(x / 10);
  } while (x > 0);
  return largest;
}
