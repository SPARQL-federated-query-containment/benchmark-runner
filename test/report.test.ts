import { expect, test } from "bun:test";
import { $ } from "bun";
import { captureEnv } from "../src/report";

test("captureEnv records the runner and solver commits checked out", async () => {
  const runner = (await $`git rev-parse HEAD`.quiet()).text().trim();
  const solver = (await $`git -C solver rev-parse HEAD`.quiet()).text().trim();
  const porcelain = (await $`git status --porcelain --ignore-submodules=none`.quiet()).text().trim();

  const env = await captureEnv();

  expect(env.runnerCommit).toBe(runner);
  expect(env.solverCommit).toBe(solver);
  expect(env.worktreeClean).toBe(porcelain === "");
}, 60_000);
