/**
 * Encodes the v2.0 toolchain consolidation decision:
 * Consolidates 16 fragmented toolchain repos into 3-4 repos (pnpm Monorepo + Changesets)
 * instead of wrapping 16 separate repos in a distributed-monolith CLI shell.
 */
export const TOOLCHAIN_CONSOLIDATION_PLAN_V2 = {
  architecture: 'pnpm-monorepo-changesets',
  targetRepoCountRange: [3, 4],
  rejectThin16RepoWrapper: true,
  unifiedCliEntry: 'dsh-dev',
  subcommands: ['init', 'dev', 'check', 'ready', 'migrate'],
};

/**
 * @param {string} cmd
 */
export function resolveToolchainSubcommand(cmd) {
  return TOOLCHAIN_CONSOLIDATION_PLAN_V2.subcommands.includes(cmd)
    ? { supported: true, command: `dsh-dev ${cmd}` }
    : { supported: false, command: null };
}
