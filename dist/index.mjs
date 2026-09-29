import { a as TaskRevisionConflictError, c as TaskStore, d as taskAssignmentRecordSchema, f as taskContextEntryRecordSchema, i as TaskNotFoundError, l as projectTaskTranscript, m as taskRecordSchema, n as TaskContextIdempotencyConflictError, o as TaskSessionNotAssignedError, p as taskDomainSpec, r as TaskId, s as TaskSessionReassignmentError, t as TaskClosedError, u as projectTaskTranscriptPage } from "./task-D7Hdkr6I.mjs";
import { Config as Config$1, apply as apply$1, renderTaskContext } from "./task-context-sync/index.mjs";
import { Config as Config$2, apply as apply$2 } from "./tool-task-context/index.mjs";
import s from "@deepseek-ai/schemastery";
//#region lib/index.js
/**
* Aggregated Cordis entry for dsh-task-notice-board.
*
* The harness `dsh-client-modules` scanner resolves a plugin's browser bundle
* through `require.resolve('<name>/package.json')`, which only works when the
* loader entry's `name` is a bare npm package specifier. So this package
* exposes exactly one plugin — bound to the package name — and forwards the
* three internal seats (durable Task store, context projection, model tools)
* off a single nested config through the child plugins the schemas below
* describe. Each child keeps its own file (`./task`, `./task-context-sync`,
* `./tool-task-context`) so it stays independently testable; only the
* externally-visible Cordis registration is unified.
*/
/** Cordis plugin name used by Loader diagnostics. */
const name = "dsh-task-notice-board";
/** Schemastery composition; each seat validates independently. */
const Config = s.object({
	task: TaskStore.Config,
	contextSync: Config$1,
	contextTools: Config$2
});
/**
* Aggregate apply: mount the durable Task store, then compose the two
* dependent child plugins under their own fibers. Cordis' `ctx.plugin`
* respects each child's `inject` list, so the fibers wait until
* `ctx.tasks` (provided by TaskStore) settles.
* @param ctx - the profile-scoped Cordis context.
* @param config - three-seat configuration validated by the schema above.
*/
function apply(ctx, config) {
	ctx.plugin(TaskStore, config.task);
	ctx.plugin(apply$1, config.contextSync);
	ctx.plugin(apply$2, config.contextTools);
}
//#endregion
export { Config, TaskClosedError, TaskContextIdempotencyConflictError, TaskId, TaskNotFoundError, TaskRevisionConflictError, TaskSessionNotAssignedError, TaskSessionReassignmentError, TaskStore, apply, name, projectTaskTranscript, projectTaskTranscriptPage, renderTaskContext, taskAssignmentRecordSchema, taskContextEntryRecordSchema, taskDomainSpec, taskRecordSchema };

//# sourceMappingURL=index.mjs.map