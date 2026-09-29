/** Dynamic Task context projection for assigned Sessions. */
import type { Context } from '@deepseek-ai/cordis';
import s from '@deepseek-ai/schemastery';
import type { TaskView } from '../task/index.ts';
/** Cordis plugin name used by Loader diagnostics. */
export declare const name = "task-context-sync";
/** The Task store and runtime-context registry required by this Consumer. */
export declare const inject: string[];
/** Complete model-visible projection bound. */
export interface Config {
    /** Maximum UTF-8 bytes in the complete model-visible Task contribution. */
    readonly maxContextBytes: number;
}
/** Schemastery validation for the projection budget. */
export declare const Config: s<Config>;
/**
 * Render one complete, bounded Task snapshot. Newest retained Session updates
 * are admitted first; omitted entries remain discoverable through the Task tool.
 * @param task - immutable Task projection to render.
 * @param maxContextBytes - maximum UTF-8 bytes for the complete returned contribution.
 * @returns tag-safe model-visible text no larger than `maxContextBytes`.
 */
export declare function renderTaskContext(task: TaskView, maxContextBytes: number): string;
/** Register the Task contribution in the retained dynamic runtime-context snapshot. */
export declare function apply(ctx: Context, config: Config): void;
