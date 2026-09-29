/** Model-facing publication and retrieval for assigned Task context. */
import type { Context } from '@deepseek-ai/cordis';
import s from '@deepseek-ai/schemastery';
/** Cordis plugin name used by Loader diagnostics. */
export declare const name = "tool-task-context";
/** Services required by the model-facing Consumer. */
export declare const inject: string[];
/** Bounded retrieval policy for one tool result. */
export interface Config {
    /** Maximum retained entries returned by one search call. */
    readonly maxSearchResults: number;
    /** Maximum UTF-8 bytes in the complete canonical search result. */
    readonly maxSearchBytes: number;
}
/** Schemastery validation for retrieval limits. */
export declare const Config: s<Config>;
/** Register publish/search tools and their model-facing use policy. */
export declare function apply(ctx: Context, config: Config): void;
