import type { StageHoverModule } from '@/lib/pawehe/hover/stageHoverModule';

/**
 * Drops nullish modules so a layer can return `null` when it has no pick.
 * Caller order is the stack — top layer first.
 */
export function visibleHoverModules(
  modules: readonly (StageHoverModule | null | undefined)[],
): StageHoverModule[] {
  return modules.filter((module): module is StageHoverModule => module != null);
}
