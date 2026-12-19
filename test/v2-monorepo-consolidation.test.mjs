import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLCHAIN_CONSOLIDATION_PLAN_V2, resolveToolchainSubcommand } from '../src/v2-monorepo-consolidation.mjs';

test('resolveToolchainSubcommand validates unified dsh-dev subcommands', () => {
  assert.equal(TOOLCHAIN_CONSOLIDATION_PLAN_V2.rejectThin16RepoWrapper, true);
  assert.equal(resolveToolchainSubcommand('migrate').command, 'dsh-dev migrate');
  assert.equal(resolveToolchainSubcommand('unknown').supported, false);
});
