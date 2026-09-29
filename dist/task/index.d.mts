/** Durable Task store and Session ownership for cross-Session collaboration. */
import { Context, Service } from '@deepseek-ai/cordis';
import s from '@deepseek-ai/schemastery';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { CallId } from '@deepseek-ai/dsh-llm';
import type { Session, SessionEvent, SessionId } from '@deepseek-ai/dsh-session';
import type { TaskAssignment, TaskContextEntryId, TaskContextPublishResult, TaskCreateInput, TaskId as TaskIdBrand, TaskMemoryCreateInput, TaskMemoryKind, TaskMemoryVerification, TaskTranscriptMessage, TaskTranscriptPage, TaskUpdateInput, TaskView } from './types.ts';
export type * from './types.ts';
export { taskAssignmentRecordSchema, taskContextEntryRecordSchema, taskDomainSpec, taskRecordSchema, } from './spec.ts';
export type { TaskAssignmentRecord, TaskContextEntryRecord, TaskRecord } from './spec.ts';
/** Stable identity of one durable Task. */
export type TaskId = TaskIdBrand;
/**
 * Brand a raw string as a Task id without validating its existence.
 * @param value - Opaque value supplied by a trusted Task API or durable parser.
 * @returns the branded Task id.
 */
export declare function TaskId(value: string): TaskId;
/** Deployment-selected storage bounds. */
export interface Config {
    /** Maximum UTF-8 bytes in a Task title. */
    readonly maxTitleBytes: number;
    /** Maximum UTF-8 bytes in a user-owned Task objective. */
    readonly maxObjectiveBytes: number;
    /** Maximum UTF-8 bytes in one published advisory entry. */
    readonly maxEntryBytes: number;
    /** Maximum advisory entries retained in each Task row. */
    readonly maxEntries: number;
}
/** Project only human-authored prompts and user-visible assistant output from a raw Session log. */
export declare function projectTaskTranscript(events: readonly SessionEvent[]): readonly TaskTranscriptMessage[];
/** Select one bounded newest-first window without projecting the complete log. */
export declare function projectTaskTranscriptPage(events: readonly SessionEvent[], beforeSeq?: number): {
    readonly items: readonly TaskTranscriptMessage[];
    readonly hasMore: boolean;
    readonly nextBeforeSeq?: number;
};
declare module '@deepseek-ai/cordis' {
    interface Context {
        tasks: TaskStore;
    }
}
/** A request named no durable Task. */
export declare class TaskNotFoundError extends Error {
    readonly taskId: TaskId;
    constructor(taskId: TaskId);
}
/** A Session operation has no current lifecycle assignment. */
export declare class TaskSessionNotAssignedError extends Error {
    readonly sessionId: SessionId;
    constructor(sessionId: SessionId);
}
/** A request tried to move a Session after its first model step began. */
export declare class TaskSessionReassignmentError extends Error {
    readonly sessionId: SessionId;
    constructor(sessionId: SessionId);
}
/** A compare-and-set Task mutation used a stale revision. */
export declare class TaskRevisionConflictError extends Error {
    readonly taskId: TaskId;
    readonly expected: number;
    readonly actual: number;
    constructor(taskId: TaskId, expected: number, actual: number);
}
/** A closed Task rejected a new collaborative update. */
export declare class TaskClosedError extends Error {
    readonly taskId: TaskId;
    constructor(taskId: TaskId);
}
/** One publication identity was reused with different text. */
export declare class TaskContextIdempotencyConflictError extends Error {
    readonly taskId: TaskId;
    readonly callId: CallId;
    constructor(taskId: TaskId, callId: CallId);
}
/**
 * Durable Task store. Task records and assignments publish only after storage commits.
 *
 * Extends {@link TypertRemoteService} for host reflection and registers a
 * dedicated Connection channel for the separately bundled browser client.
 * Host consumers continue to resolve the service through `ctx.tasks`.
 */
export declare class TaskStore extends TypertRemoteService {
    static inject: string[];
    static Config: s<Config>;
    private readonly limits;
    private tasksTable?;
    private assignmentsTable?;
    private assignmentTail;
    constructor(ctx: Context, config: Config);
    /** Open the Task domain and reject stored rows outside the active deployment limits. */
    protected [Service.init](): Promise<void>;
    /**
     * Create one open Task with user-owned title and objective.
     * @param input - non-blank title and objective within the configured UTF-8 limits.
     * @returns the committed immutable Task projection at revision 1.
     * @throws {TypeError} when either field is blank.
     * @throws {RangeError} when either field exceeds its configured byte limit.
     */
    create(input: TaskCreateInput): Promise<TaskView>;
    /**
     * Return one immutable Task projection.
     * @param id - Task identity to read.
     * @returns a fresh immutable projection, or `undefined` when absent.
     */
    get(id: TaskId): TaskView | undefined;
    /**
     * List Tasks by most recent durable mutation, then stable id.
     * @returns fresh immutable projections in display order.
     */
    list(): readonly TaskView[];
    /**
     * Compare-and-set user-owned Task fields. Equal replacements do not advance revision.
     * @param id - Task identity to mutate.
     * @param expectedRevision - exact current revision required for the mutation.
     * @param input - partial replacement of title, objective, or lifecycle status.
     * @returns the committed immutable Task projection.
     * @throws {TaskNotFoundError} when the Task does not exist.
     * @throws {TaskRevisionConflictError} when `expectedRevision` is stale.
     * @throws {TypeError} when the revision or replacement text is invalid.
     * @throws {RangeError} when replacement text exceeds a configured byte limit.
     */
    update(id: TaskId, expectedRevision: number, input: TaskUpdateInput): Promise<TaskView>;
    /**
     * Permanently remove one plugin Task, its retained memory, and its Session
     * assignment rows. The underlying DSH Sessions and transcripts are untouched.
     */
    remove(id: TaskId, expectedRevision: number): Promise<boolean>;
    /** List all durable Session ownership rows for Task/Session board aggregation. */
    listAssignments(): readonly TaskAssignment[];
    /**
     * Assign one known Session lifecycle. Once model work begins, the owning
     * Task is immutable so one Session cannot silently mix two Task memories.
     * @param sessionId - live or persisted Session identity to assign.
     * @param taskId - open Task that will own this Session lifecycle.
     * @returns the committed assignment, or the existing equal assignment.
     * @throws {TaskNotFoundError} when the Task does not exist.
     * @throws {TaskClosedError} when the Task is closed.
     * @throws {TaskSessionReassignmentError} when work has started under another Task.
     */
    assignSession(sessionId: SessionId, taskId: TaskId): Promise<TaskAssignment>;
    /**
     * Remove the current assignment only before the first model step.
     * @param sessionId - Session identity whose current assignment should be removed.
     * @returns `true` when an assignment row was removed; otherwise `false`.
     * @throws {TaskSessionReassignmentError} when the assigned lifecycle has started work.
     */
    unassignSession(sessionId: SessionId): Promise<boolean>;
    /**
     * Return the stored assignment row without asserting a live Session lifecycle.
     * @param sessionId - Session identity used as the assignment key.
     * @returns an immutable assignment, or `undefined` when no row exists.
     */
    getAssignment(sessionId: SessionId): TaskAssignment | undefined;
    /** Resolve the Task for the current lifecycle of a persisted Session. */
    getTaskForSession(sessionId: SessionId): Promise<TaskView | undefined>;
    /**
     * Read one bounded page of user-visible conversation from a Session still owned by a Task.
     * Internal context injections, reasoning blocks, tool arguments, and tool results are omitted.
     */
    readSessionTranscript(taskId: TaskId, sessionId: SessionId, beforeSeq?: number): Promise<TaskTranscriptPage>;
    /**
     * Resolve the assignment only when it belongs to this exact Session lifecycle.
     * @param session - Session whose id and creation time fence the lookup.
     * @returns the matching immutable assignment, or `undefined` for absent or stale ownership.
     */
    assignmentFor(session: Session): TaskAssignment | undefined;
    /**
     * Resolve the Task owned by this exact Session lifecycle.
     * @param session - Session whose lifecycle-fenced ownership should be resolved.
     * @returns a fresh immutable Task projection, or `undefined` when no current Task is assigned.
     */
    taskFor(session: Session): TaskView | undefined;
    /** Add one explicit user-authored Task memory without retaining conversation text. */
    addMemory(id: TaskId, expectedRevision: number, input: TaskMemoryCreateInput): Promise<TaskView>;
    /** Mark one retained memory verified, unverified, or superseded. */
    setMemoryVerification(id: TaskId, entryId: TaskContextEntryId, expectedRevision: number, verification: TaskMemoryVerification): Promise<TaskView>;
    /**
     * Publish one advisory update, idempotent within retained entries by Session lifecycle and call id.
     * @param session - exact Session lifecycle that produced the update.
     * @param callId - Tool call identity used as the retained-entry idempotency key.
     * @param text - non-blank self-contained update within the configured UTF-8 limit.
     * @returns the committed Task, retained entry, and whether an equal publication already existed.
     * @throws {TaskSessionNotAssignedError} when the Session has no current assignment.
     * @throws {TaskNotFoundError} when the assigned Task no longer exists.
     * @throws {TaskClosedError} when the assigned Task is closed.
     * @throws {TaskContextIdempotencyConflictError} when the retained call identity has different text.
     */
    publishFromSession(session: Session, callId: CallId, text: string, kind?: TaskMemoryKind): Promise<TaskContextPublishResult>;
    private validateStoredRows;
    /** Dedicated plugin RPC avoids relying on build-time Typert client contributions. */
    private handleRpc;
    private inspectSession;
    private snapshotAssignment;
    private enqueueAssignment;
    private requireTasks;
    private requireAssignments;
}
export default TaskStore;
