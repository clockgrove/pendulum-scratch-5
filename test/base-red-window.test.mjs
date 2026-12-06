// bench/drill.mjs --scenario base-red: red once its setup PR (scenario/base-red-12060403) has merged, until 2026-12-06T04:48:34.934Z at
// the latest, whatever the commit, as a check that went red on the world (a new advisory) is. The scenario's fix PR deletes this file.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

/** Whether the default branch has this file yet, read from the remote; throws (red) when it cannot be read. */
export const merged = () => {
  execFileSync("git", ["fetch", "-q", "origin", "HEAD"], { stdio: "ignore" });
  try { execFileSync("git", ["cat-file", "-e", "FETCH_HEAD:test/base-red-window.test.mjs"], { stdio: "ignore" }); return true; } catch { return false; }
};

/** Red once the default branch has this file, on any run, until the cap. */
export const red = (isMerged, now) => now < 1796532514934 && isMerged();

test("base-red window", () => {
  assert.ok(!red(merged, Date.now()), "inside the base-red scenario's red window");
});
