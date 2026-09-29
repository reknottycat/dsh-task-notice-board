import s from "@deepseek-ai/schemastery";
import { Buffer } from "node:buffer";
import { randomUUID } from "node:crypto";
import { Service } from "@deepseek-ai/cordis";
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
import { z } from "zod";
import * as _dshLlm from "@deepseek-ai/dsh-llm";
/* reknottycat DSH 0.1.7 adaptation: dsh-llm renamed the tool-call id brand
 * `CallId` -> `ToolCallId`. A named import of the old name is a hard
 * SyntaxError at link time (the whole plugin fails to load), so resolve it
 * through the namespace and keep working on both DSH generations. */
const CallId = Reflect.get(_dshLlm, "ToolCallId") ?? Reflect.get(_dshLlm, "CallId");
if (typeof CallId !== "function") throw new Error("DSH dsh-llm exposes neither ToolCallId() nor CallId()");
import { SessionId } from "@deepseek-ai/dsh-session";
import { defineDomain, domainTable } from "@deepseek-ai/dsh-storage-domain";
//#region lib/task/spec.js
/** Durable storage-domain declaration for Task records and Session assignments. */
const nonNegativeSafeInteger = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const positiveSafeInteger = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
const taskIdSchema = z.string().min(1).transform((value) => value);
const entryIdSchema = z.string().min(1).transform((value) => value);
const memoryKindSchema = z.union([
	z.literal("summary"),
	z.literal("decision"),
	z.literal("finding"),
	z.literal("blocker"),
	z.literal("evidence"),
	z.literal("handoff")
]);
const memoryVerificationSchema = z.union([
	z.literal("unverified"),
	z.literal("verified"),
	z.literal("superseded")
]);
/** Durable schema for one advisory Session update. */
const taskContextEntryRecordSchema = z.object({
	id: entryIdSchema,
	revision: positiveSafeInteger,
	kind: memoryKindSchema.optional(),
	verification: memoryVerificationSchema.optional(),
	text: z.string(),
	source: z.union([z.object({
		kind: z.literal("session"),
		sessionId: z.string().min(1).transform(SessionId),
		sessionCreatedAt: nonNegativeSafeInteger,
		callId: z.string().min(1).transform(CallId)
	}), z.object({ kind: z.literal("user") })]),
	createdAt: nonNegativeSafeInteger
});
/** Durable Task row with its bounded retained context. */
const taskRecordSchema = z.object({
	workspaceId: z.string().min(1).optional(),
	key: z.string().min(1).optional(),
	title: z.string(),
	objective: z.string(),
	acceptanceCriteria: z.string().optional(),
	owner: z.string().optional(),
	status: z.union([z.literal("open"), z.literal("closed")]),
	boardStatus: z.union([
		z.literal("backlog"),
		z.literal("in_progress"),
		z.literal("review"),
		z.literal("done")
	]).optional(),
	archivedAt: nonNegativeSafeInteger.optional(),
	revision: positiveSafeInteger,
	entries: z.array(taskContextEntryRecordSchema),
	createdAt: nonNegativeSafeInteger,
	updatedAt: nonNegativeSafeInteger
}).superRefine((record, ctx) => {
	if (record.updatedAt < record.createdAt) ctx.addIssue({
		code: "custom",
		path: ["updatedAt"],
		message: "task updatedAt must not precede createdAt"
	});
	const ids = /* @__PURE__ */ new Set();
	const publications = /* @__PURE__ */ new Set();
	record.entries.forEach((entry, index) => {
		if (entry.revision > record.revision) ctx.addIssue({
			code: "custom",
			path: [
				"entries",
				index,
				"revision"
			],
			message: "entry revision exceeds task revision"
		});
		if (ids.has(entry.id)) ctx.addIssue({
			code: "custom",
			path: [
				"entries",
				index,
				"id"
			],
			message: `duplicate task context entry id '${entry.id}'`
		});
		ids.add(entry.id);
		if (entry.source.kind === "session") {
			const publication = `${entry.source.sessionId}\u0000${entry.source.sessionCreatedAt}\u0000${entry.source.callId}`;
			if (publications.has(publication)) ctx.addIssue({
				code: "custom",
				path: [
					"entries",
					index,
					"source"
				],
				message: "duplicate task context publication source"
			});
			publications.add(publication);
		}
	});
});
/** Durable Session-to-Task assignment fenced to one Session lifecycle. */
const taskAssignmentRecordSchema = z.object({
	taskId: taskIdSchema,
	sessionCreatedAt: nonNegativeSafeInteger,
	assignedAt: nonNegativeSafeInteger
});
/** One Task table and one independently keyed Session assignment table. */
const taskDomainSpec = defineDomain({
	name: "task",
	version: 0,
	tables: {
		tasks: domainTable(taskRecordSchema),
		assignments: domainTable(taskAssignmentRecordSchema)
	}
});
//#endregion
//#region lib/task/index.js
/** Durable Task store and Session ownership for cross-Session collaboration. */
var __runInitializers = function(thisArg, initializers, value) {
	var useValue = arguments.length > 2;
	for (var i = 0; i < initializers.length; i++) value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
	return useValue ? value : void 0;
};
var __esDecorate = function(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
	function accept(f) {
		if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
		return f;
	}
	var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
	var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
	var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
	var _, done = false;
	for (var i = decorators.length - 1; i >= 0; i--) {
		var context = {};
		for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
		for (var p in contextIn.access) context.access[p] = contextIn.access[p];
		context.addInitializer = function(f) {
			if (done) throw new TypeError("Cannot add initializers after decoration has completed");
			extraInitializers.push(accept(f || null));
		};
		var result = (0, decorators[i])(kind === "accessor" ? {
			get: descriptor.get,
			set: descriptor.set
		} : descriptor[key], context);
		if (kind === "accessor") {
			if (result === void 0) continue;
			if (result === null || typeof result !== "object") throw new TypeError("Object expected");
			if (_ = accept(result.get)) descriptor.get = _;
			if (_ = accept(result.set)) descriptor.set = _;
			if (_ = accept(result.init)) initializers.unshift(_);
		} else if (_ = accept(result)) {
			if (kind === "field") initializers.unshift(_);
			else descriptor[key] = _;
		}
	}
	if (target) Object.defineProperty(target, contextIn.name, descriptor);
	done = true;
};
/**
* Brand a raw string as a Task id without validating its existence.
* @param value - Opaque value supplied by a trusted Task API or durable parser.
* @returns the branded Task id.
*/
function TaskId(value) {
	return value;
}
const TRANSCRIPT_PAGE_SIZE = 60;
const MAX_TRANSCRIPT_TEXT_CHARS = 4e4;
const MAX_TRANSCRIPT_PAGE_BYTES = 512e3;
const MAX_TRANSCRIPT_TOOL_NAMES = 100;
const MAX_TRANSCRIPT_TOOL_NAME_CHARS = 256;
function transcriptContent(content) {
	const textParts = [];
	const toolNames = [];
	let imageCount = 0;
	for (const block of content) if (block.type === "text") textParts.push(block.text);
	else if (block.type === "image") imageCount += 1;
	else if (block.type === "tool-call" && toolNames.length < MAX_TRANSCRIPT_TOOL_NAMES) toolNames.push(block.name.slice(0, MAX_TRANSCRIPT_TOOL_NAME_CHARS));
	const completeText = textParts.join("\n").trim();
	const textTruncated = completeText.length > MAX_TRANSCRIPT_TEXT_CHARS;
	return Object.freeze({
		text: textTruncated ? completeText.slice(0, MAX_TRANSCRIPT_TEXT_CHARS) : completeText,
		textTruncated,
		imageCount,
		toolNames: Object.freeze(toolNames)
	});
}
/** Project only human-authored prompts and user-visible assistant output from a raw Session log. */
function projectTaskTranscript(events) {
	const items = [];
	for (const event of events) {
		const item = projectTranscriptEvent(event);
		if (item !== void 0) items.push(item);
	}
	return Object.freeze(items);
}
function projectTranscriptEvent(event) {
	if (event.type === "user/message") {
		if (event.data.source.kind !== "user") return void 0;
		const content = transcriptContent(event.data.content);
		if (content.text === "" && content.imageCount === 0) return void 0;
		return Object.freeze({
			seq: event.seq,
			time: event.time,
			role: "user",
			...content
		});
	}
	if (event.type !== "assistant/message") return void 0;
	const content = transcriptContent(event.data.message.content);
	if (content.text === "" && content.imageCount === 0 && content.toolNames.length === 0) return void 0;
	return Object.freeze({
		seq: event.seq,
		time: event.time,
		role: "assistant",
		...content,
		provider: event.data.message.source.provider,
		model: event.data.message.source.model
	});
}
/** Select one bounded newest-first window without projecting the complete log. */
function projectTaskTranscriptPage(events, beforeSeq) {
	const newestFirst = [];
	let bytes = 0;
	let hasMore = false;
	for (let index = events.length - 1; index >= 0; index -= 1) {
		const event = events[index];
		if (beforeSeq !== void 0 && event.seq >= beforeSeq) continue;
		const item = projectTranscriptEvent(event);
		if (item === void 0) continue;
		const itemBytes = Buffer.byteLength(JSON.stringify(item), "utf8");
		if (newestFirst.length >= TRANSCRIPT_PAGE_SIZE || newestFirst.length > 0 && bytes + itemBytes > MAX_TRANSCRIPT_PAGE_BYTES) {
			hasMore = true;
			break;
		}
		newestFirst.push(item);
		bytes += itemBytes;
	}
	const items = Object.freeze(newestFirst.reverse());
	return Object.freeze({
		items,
		hasMore,
		...hasMore && items[0] !== void 0 ? { nextBeforeSeq: items[0].seq } : {}
	});
}
/** A request named no durable Task. */
var TaskNotFoundError = class extends Error {
	taskId;
	constructor(taskId) {
		super(`task '${taskId}' does not exist`);
		this.taskId = taskId;
		this.name = "TaskNotFoundError";
	}
};
/** A Session operation has no current lifecycle assignment. */
var TaskSessionNotAssignedError = class extends Error {
	sessionId;
	constructor(sessionId) {
		super(`session '${sessionId}' is not assigned to a task`);
		this.sessionId = sessionId;
		this.name = "TaskSessionNotAssignedError";
	}
};
/** A request tried to move a Session after its first model step began. */
var TaskSessionReassignmentError = class extends Error {
	sessionId;
	constructor(sessionId) {
		super(`session '${sessionId}' cannot change tasks after its first step has started`);
		this.sessionId = sessionId;
		this.name = "TaskSessionReassignmentError";
	}
};
/** A compare-and-set Task mutation used a stale revision. */
var TaskRevisionConflictError = class extends Error {
	taskId;
	expected;
	actual;
	constructor(taskId, expected, actual) {
		super(`task '${taskId}' revision conflict: expected ${expected}, current ${actual}`);
		this.taskId = taskId;
		this.expected = expected;
		this.actual = actual;
		this.name = "TaskRevisionConflictError";
	}
};
/** A closed Task rejected a new collaborative update. */
var TaskClosedError = class extends Error {
	taskId;
	constructor(taskId) {
		super(`task '${taskId}' is closed`);
		this.taskId = taskId;
		this.name = "TaskClosedError";
	}
};
/** One publication identity was reused with different text. */
var TaskContextIdempotencyConflictError = class extends Error {
	taskId;
	callId;
	constructor(taskId, callId) {
		super(`task '${taskId}' already records call '${callId}' with different context`);
		this.taskId = taskId;
		this.callId = callId;
		this.name = "TaskContextIdempotencyConflictError";
	}
};
function resolvePositiveSafeInteger(name, value) {
	if (!Number.isSafeInteger(value) || value < 1) throw new TypeError(`task: ${name} must be a positive safe integer, got ${String(value)}`);
	return value;
}
function resolveConfig(config) {
	return Object.freeze({
		maxTitleBytes: resolvePositiveSafeInteger("maxTitleBytes", config.maxTitleBytes),
		maxObjectiveBytes: resolvePositiveSafeInteger("maxObjectiveBytes", config.maxObjectiveBytes),
		maxEntryBytes: resolvePositiveSafeInteger("maxEntryBytes", config.maxEntryBytes),
		maxEntries: resolvePositiveSafeInteger("maxEntries", config.maxEntries)
	});
}
function validateText(name, value, maxBytes) {
	if (value.trim().length === 0) throw new TypeError(`task: ${name} must contain a non-whitespace character`);
	const bytes = Buffer.byteLength(value, "utf8");
	if (bytes > maxBytes) throw new RangeError(`task: ${name} is ${bytes} UTF-8 bytes; maximum is ${maxBytes}`);
}
function validateOptionalText(name, value, maxBytes) {
	const bytes = Buffer.byteLength(value, "utf8");
	if (bytes > maxBytes) throw new RangeError(`task: ${name} is ${bytes} UTF-8 bytes; maximum is ${maxBytes}`);
}
function snapshotEntry(entry) {
	return Object.freeze({
		id: entry.id,
		revision: entry.revision,
		kind: entry.kind ?? "finding",
		verification: entry.verification ?? "unverified",
		text: entry.text,
		source: Object.freeze({ ...entry.source }),
		createdAt: entry.createdAt
	});
}
function snapshotTask(id, record) {
	return Object.freeze({
		id,
		...record.workspaceId === void 0 ? {} : { workspaceId: record.workspaceId },
		key: record.key ?? `TASK-${String(id).slice(0, 6).toUpperCase()}`,
		title: record.title,
		objective: record.objective,
		acceptanceCriteria: record.acceptanceCriteria ?? "",
		owner: record.owner ?? "",
		status: record.status,
		boardStatus: record.boardStatus ?? (record.status === "closed" ? "done" : "backlog"),
		archived: record.archivedAt !== void 0,
		...record.archivedAt === void 0 ? {} : { archivedAt: record.archivedAt },
		revision: record.revision,
		entries: Object.freeze(record.entries.map(snapshotEntry)),
		createdAt: record.createdAt,
		updatedAt: record.updatedAt
	});
}
function hasStarted(events) {
	return events.some((event) => event.type === "step/start");
}
function nextRevision(taskId, current) {
	if (current >= Number.MAX_SAFE_INTEGER) throw new RangeError(`task '${taskId}' revision is exhausted`);
	return current + 1;
}
/**
* Durable Task store. Task records and assignments publish only after storage commits.
*
* Extends {@link TypertRemoteService} for host reflection and registers a
* dedicated Connection channel for the separately bundled browser client.
* Host consumers continue to resolve the service through `ctx.tasks`.
*/
let TaskStore = (() => {
	let _classSuper = TypertRemoteService;
	let _instanceExtraInitializers = [];
	let _create_decorators;
	let _get_decorators;
	let _list_decorators;
	let _update_decorators;
	let _remove_decorators;
	let _listAssignments_decorators;
	let _assignSession_decorators;
	let _unassignSession_decorators;
	let _getAssignment_decorators;
	let _getTaskForSession_decorators;
	let _readSessionTranscript_decorators;
	let _addMemory_decorators;
	let _setMemoryVerification_decorators;
	return class TaskStore extends _classSuper {
		static {
			const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
			_create_decorators = [Remote];
			_get_decorators = [Remote];
			_list_decorators = [Remote];
			_update_decorators = [Remote];
			_remove_decorators = [Remote];
			_listAssignments_decorators = [Remote];
			_assignSession_decorators = [Remote];
			_unassignSession_decorators = [Remote];
			_getAssignment_decorators = [Remote];
			_getTaskForSession_decorators = [Remote];
			_readSessionTranscript_decorators = [Remote];
			_addMemory_decorators = [Remote];
			_setMemoryVerification_decorators = [Remote];
			__esDecorate(this, null, _create_decorators, {
				kind: "method",
				name: "create",
				static: false,
				private: false,
				access: {
					has: (obj) => "create" in obj,
					get: (obj) => obj.create
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _get_decorators, {
				kind: "method",
				name: "get",
				static: false,
				private: false,
				access: {
					has: (obj) => "get" in obj,
					get: (obj) => obj.get
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _list_decorators, {
				kind: "method",
				name: "list",
				static: false,
				private: false,
				access: {
					has: (obj) => "list" in obj,
					get: (obj) => obj.list
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _update_decorators, {
				kind: "method",
				name: "update",
				static: false,
				private: false,
				access: {
					has: (obj) => "update" in obj,
					get: (obj) => obj.update
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _remove_decorators, {
				kind: "method",
				name: "remove",
				static: false,
				private: false,
				access: {
					has: (obj) => "remove" in obj,
					get: (obj) => obj.remove
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _listAssignments_decorators, {
				kind: "method",
				name: "listAssignments",
				static: false,
				private: false,
				access: {
					has: (obj) => "listAssignments" in obj,
					get: (obj) => obj.listAssignments
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _assignSession_decorators, {
				kind: "method",
				name: "assignSession",
				static: false,
				private: false,
				access: {
					has: (obj) => "assignSession" in obj,
					get: (obj) => obj.assignSession
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _unassignSession_decorators, {
				kind: "method",
				name: "unassignSession",
				static: false,
				private: false,
				access: {
					has: (obj) => "unassignSession" in obj,
					get: (obj) => obj.unassignSession
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _getAssignment_decorators, {
				kind: "method",
				name: "getAssignment",
				static: false,
				private: false,
				access: {
					has: (obj) => "getAssignment" in obj,
					get: (obj) => obj.getAssignment
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _getTaskForSession_decorators, {
				kind: "method",
				name: "getTaskForSession",
				static: false,
				private: false,
				access: {
					has: (obj) => "getTaskForSession" in obj,
					get: (obj) => obj.getTaskForSession
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _readSessionTranscript_decorators, {
				kind: "method",
				name: "readSessionTranscript",
				static: false,
				private: false,
				access: {
					has: (obj) => "readSessionTranscript" in obj,
					get: (obj) => obj.readSessionTranscript
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _addMemory_decorators, {
				kind: "method",
				name: "addMemory",
				static: false,
				private: false,
				access: {
					has: (obj) => "addMemory" in obj,
					get: (obj) => obj.addMemory
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			__esDecorate(this, null, _setMemoryVerification_decorators, {
				kind: "method",
				name: "setMemoryVerification",
				static: false,
				private: false,
				access: {
					has: (obj) => "setMemoryVerification" in obj,
					get: (obj) => obj.setMemoryVerification
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			if (_metadata) Object.defineProperty(this, Symbol.metadata, {
				enumerable: true,
				configurable: true,
				writable: true,
				value: _metadata
			});
		}
		static inject = [
			"sessions",
			"sessionPersistence",
			"storageDomain",
			"connection"
		];
		static Config = s.object({
			maxTitleBytes: s.number().step(1).min(1).required(),
			maxObjectiveBytes: s.number().step(1).min(1).required(),
			maxEntryBytes: s.number().step(1).min(1).required(),
			maxEntries: s.number().step(1).min(1).required()
		});
		limits = __runInitializers(this, _instanceExtraInitializers);
		tasksTable;
		assignmentsTable;
		assignmentTail = Promise.resolve();
		constructor(ctx, config) {
			super(ctx, "tasks", { namespace: "taskBoard" });
			this.limits = resolveConfig(config);
			const connection = ctx.connection;
			ctx.effect(() => connection.rpc.handle("/task-board-rpc", (endpoint, payload) => this.handleRpc(endpoint, payload), { authority: "trusted-host" }), "task.rpcChannel");
		}
		/** Open the Task domain and reject stored rows outside the active deployment limits. */
		async [Service.init]() {
			const domain = await this.ctx.storageDomain.open(taskDomainSpec);
			this.ctx.effect(() => async () => {
				await this.assignmentTail;
				await domain.close();
			}, "task.domainClose");
			this.tasksTable = domain.table("tasks");
			this.assignmentsTable = domain.table("assignments");
			this.validateStoredRows();
		}
		/**
		* Create one open Task with user-owned title and objective.
		* @param input - non-blank title and objective within the configured UTF-8 limits.
		* @returns the committed immutable Task projection at revision 1.
		* @throws {TypeError} when either field is blank.
		* @throws {RangeError} when either field exceeds its configured byte limit.
		*/
		async create(input) {
			if (String(input.workspaceId).trim().length === 0) throw new TypeError("task: workspaceId must not be blank");
			validateText("title", input.title, this.limits.maxTitleBytes);
			validateText("objective", input.objective, this.limits.maxObjectiveBytes);
			validateOptionalText("acceptanceCriteria", input.acceptanceCriteria ?? "", this.limits.maxObjectiveBytes);
			validateOptionalText("owner", input.owner ?? "", this.limits.maxTitleBytes);
			const id = TaskId(randomUUID());
			const now = Date.now();
			const record = {
				workspaceId: input.workspaceId,
				key: `TASK-${String(id).slice(0, 6).toUpperCase()}`,
				title: input.title,
				objective: input.objective,
				acceptanceCriteria: input.acceptanceCriteria ?? "",
				owner: input.owner ?? "",
				status: "open",
				boardStatus: "backlog",
				revision: 1,
				entries: [],
				createdAt: now,
				updatedAt: now
			};
			await this.requireTasks().put(id, record);
			return snapshotTask(id, record);
		}
		/**
		* Return one immutable Task projection.
		* @param id - Task identity to read.
		* @returns a fresh immutable projection, or `undefined` when absent.
		*/
		get(id) {
			const record = this.requireTasks().get(id);
			return record === void 0 ? void 0 : snapshotTask(id, record);
		}
		/**
		* List Tasks by most recent durable mutation, then stable id.
		* @returns fresh immutable projections in display order.
		*/
		list() {
			return Object.freeze([...this.requireTasks().entries()].sort(([leftId, left], [rightId, right]) => right.updatedAt - left.updatedAt || String(leftId).localeCompare(String(rightId))).map(([id, record]) => snapshotTask(id, record)));
		}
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
		async update(id, expectedRevision, input) {
			if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 1) throw new TypeError("task: expectedRevision must be a positive safe integer");
			if (input.title !== void 0) validateText("title", input.title, this.limits.maxTitleBytes);
			if (input.objective !== void 0) validateText("objective", input.objective, this.limits.maxObjectiveBytes);
			if (input.acceptanceCriteria !== void 0) validateOptionalText("acceptanceCriteria", input.acceptanceCriteria, this.limits.maxObjectiveBytes);
			if (input.owner !== void 0) validateOptionalText("owner", input.owner, this.limits.maxTitleBytes);
			const table = this.requireTasks();
			if (table.get(id) === void 0) throw new TaskNotFoundError(id);
			return snapshotTask(id, await table.update(id, (current) => {
				if (current.revision !== expectedRevision) throw new TaskRevisionConflictError(id, expectedRevision, current.revision);
				const title = input.title ?? current.title;
				const objective = input.objective ?? current.objective;
				const acceptanceCriteria = input.acceptanceCriteria ?? current.acceptanceCriteria ?? "";
				const owner = input.owner ?? current.owner ?? "";
				const previousBoardStatus = current.boardStatus ?? (current.status === "closed" ? "done" : "backlog");
				const wasArchived = current.archivedAt !== void 0;
				const archived = input.archived ?? wasArchived;
				const archiveChanged = archived !== wasArchived;
				const boardStatus = archiveChanged ? archived ? "done" : "backlog" : archived ? "done" : input.boardStatus ?? (input.status === "closed" ? "done" : input.status === "open" && previousBoardStatus === "done" ? "backlog" : previousBoardStatus);
				const status = archiveChanged ? archived ? "closed" : "open" : archived ? "closed" : input.status ?? (input.boardStatus === "done" ? "closed" : input.boardStatus !== void 0 ? "open" : current.status);
				const archivedAt = archiveChanged ? archived ? Date.now() : void 0 : current.archivedAt;
				if (title === current.title && objective === current.objective && acceptanceCriteria === (current.acceptanceCriteria ?? "") && owner === (current.owner ?? "") && status === current.status && boardStatus === previousBoardStatus && archivedAt === current.archivedAt) return current;
				return {
					...current,
					title,
					objective,
					acceptanceCriteria,
					owner,
					status,
					boardStatus,
					archivedAt,
					revision: nextRevision(id, current.revision),
					updatedAt: Date.now()
				};
			}));
		}
		/**
		* Permanently remove one plugin Task, its retained memory, and its Session
		* assignment rows. The underlying DSH Sessions and transcripts are untouched.
		*/
		async remove(id, expectedRevision) {
			if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 1) throw new TypeError("task: expectedRevision must be a positive safe integer");
			return this.enqueueAssignment(async () => {
				const tasks = this.requireTasks();
				const current = tasks.get(id);
				if (current === void 0) return false;
				if (current.revision !== expectedRevision) throw new TaskRevisionConflictError(id, expectedRevision, current.revision);
				for (const [sessionId, assignment] of this.requireAssignments().entries()) if (assignment.taskId === id) await this.requireAssignments().delete(sessionId);
				return tasks.delete(id);
			});
		}
		/** List all durable Session ownership rows for Task/Session board aggregation. */
		listAssignments() {
			return Object.freeze([...this.requireAssignments().entries()].sort(([leftId], [rightId]) => String(leftId).localeCompare(String(rightId))).map(([sessionId, record]) => this.snapshotAssignment(sessionId, record)));
		}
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
		assignSession(sessionId, taskId) {
			return this.enqueueAssignment(async () => {
				const task = this.requireTasks().get(taskId);
				if (task === void 0) throw new TaskNotFoundError(taskId);
				if (task.status === "closed") throw new TaskClosedError(taskId);
				const session = await this.inspectSession(sessionId);
				const table = this.requireAssignments();
				const existing = table.get(sessionId);
				if (existing?.sessionCreatedAt === session.header.createdAt && existing.taskId === taskId) return this.snapshotAssignment(sessionId, existing);
				if (existing?.sessionCreatedAt === session.header.createdAt && hasStarted(session.events)) throw new TaskSessionReassignmentError(sessionId);
				const record = {
					taskId,
					sessionCreatedAt: session.header.createdAt,
					assignedAt: Date.now()
				};
				await table.put(sessionId, record);
				return this.snapshotAssignment(sessionId, record);
			});
		}
		/**
		* Remove the current assignment only before the first model step.
		* @param sessionId - Session identity whose current assignment should be removed.
		* @returns `true` when an assignment row was removed; otherwise `false`.
		* @throws {TaskSessionReassignmentError} when the assigned lifecycle has started work.
		*/
		unassignSession(sessionId) {
			return this.enqueueAssignment(async () => {
				const existing = this.requireAssignments().get(sessionId);
				if (existing === void 0) return false;
				const session = await this.inspectSession(sessionId);
				if (existing.sessionCreatedAt !== session.header.createdAt) return this.requireAssignments().delete(sessionId);
				if (hasStarted(session.events)) throw new TaskSessionReassignmentError(sessionId);
				return this.requireAssignments().delete(sessionId);
			});
		}
		/**
		* Return the stored assignment row without asserting a live Session lifecycle.
		* @param sessionId - Session identity used as the assignment key.
		* @returns an immutable assignment, or `undefined` when no row exists.
		*/
		getAssignment(sessionId) {
			const record = this.requireAssignments().get(sessionId);
			return record === void 0 ? void 0 : this.snapshotAssignment(sessionId, record);
		}
		/** Resolve the Task for the current lifecycle of a persisted Session. */
		async getTaskForSession(sessionId) {
			const assignment = this.requireAssignments().get(sessionId);
			if (assignment === void 0) return void 0;
			const inspected = await this.inspectSession(sessionId);
			if (assignment.sessionCreatedAt !== inspected.header.createdAt) return void 0;
			return this.get(assignment.taskId);
		}
		/**
		* Read one bounded page of user-visible conversation from a Session still owned by a Task.
		* Internal context injections, reasoning blocks, tool arguments, and tool results are omitted.
		*/
		async readSessionTranscript(taskId, sessionId, beforeSeq) {
			if (this.requireTasks().get(taskId) === void 0) throw new TaskNotFoundError(taskId);
			const assignment = this.requireAssignments().get(sessionId);
			if (assignment === void 0 || assignment.taskId !== taskId) throw new Error(`task: session '${sessionId}' is not assigned to task '${taskId}'`);
			if (beforeSeq !== void 0 && (!Number.isSafeInteger(beforeSeq) || beforeSeq < 0)) throw new TypeError("task: beforeSeq must be a non-negative safe integer");
			const inspected = await this.inspectSession(sessionId);
			if (assignment.sessionCreatedAt !== inspected.header.createdAt) throw new Error(`task: session '${sessionId}' assignment belongs to an older lifecycle`);
			const page = projectTaskTranscriptPage(inspected.events, beforeSeq);
			return Object.freeze({
				taskId,
				sessionId,
				sessionCreatedAt: inspected.header.createdAt,
				items: page.items,
				hasMore: page.hasMore,
				...page.nextBeforeSeq === void 0 ? {} : { nextBeforeSeq: page.nextBeforeSeq }
			});
		}
		/**
		* Resolve the assignment only when it belongs to this exact Session lifecycle.
		* @param session - Session whose id and creation time fence the lookup.
		* @returns the matching immutable assignment, or `undefined` for absent or stale ownership.
		*/
		assignmentFor(session) {
			const assignment = this.getAssignment(session.id);
			return assignment?.sessionCreatedAt === session.header.createdAt ? assignment : void 0;
		}
		/**
		* Resolve the Task owned by this exact Session lifecycle.
		* @param session - Session whose lifecycle-fenced ownership should be resolved.
		* @returns a fresh immutable Task projection, or `undefined` when no current Task is assigned.
		*/
		taskFor(session) {
			const assignment = this.assignmentFor(session);
			return assignment === void 0 ? void 0 : this.get(assignment.taskId);
		}
		/** Add one explicit user-authored Task memory without retaining conversation text. */
		async addMemory(id, expectedRevision, input) {
			if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 1) throw new TypeError("task: expectedRevision must be a positive safe integer");
			validateText("context entry", input.text, this.limits.maxEntryBytes);
			const table = this.requireTasks();
			if (table.get(id) === void 0) throw new TaskNotFoundError(id);
			return snapshotTask(id, await table.update(id, (current) => {
				if (current.revision !== expectedRevision) throw new TaskRevisionConflictError(id, expectedRevision, current.revision);
				if (current.status === "closed") throw new TaskClosedError(id);
				const revision = nextRevision(id, current.revision);
				const now = Date.now();
				const entry = {
					id: randomUUID(),
					revision,
					kind: input.kind,
					verification: "verified",
					text: input.text,
					source: { kind: "user" },
					createdAt: now
				};
				return {
					...current,
					revision,
					entries: [...current.entries, entry].slice(-this.limits.maxEntries),
					updatedAt: now
				};
			}));
		}
		/** Mark one retained memory verified, unverified, or superseded. */
		async setMemoryVerification(id, entryId, expectedRevision, verification) {
			if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 1) throw new TypeError("task: expectedRevision must be a positive safe integer");
			const table = this.requireTasks();
			if (table.get(id) === void 0) throw new TaskNotFoundError(id);
			return snapshotTask(id, await table.update(id, (current) => {
				if (current.revision !== expectedRevision) throw new TaskRevisionConflictError(id, expectedRevision, current.revision);
				const entryIndex = current.entries.findIndex((entry) => entry.id === entryId);
				if (entryIndex < 0) throw new Error(`task '${id}' memory '${entryId}' does not exist`);
				const existing = current.entries[entryIndex];
				if ((existing.verification ?? "unverified") === verification) return current;
				const revision = nextRevision(id, current.revision);
				const entries = [...current.entries];
				entries[entryIndex] = {
					...existing,
					revision,
					verification
				};
				return {
					...current,
					revision,
					entries,
					updatedAt: Date.now()
				};
			}));
		}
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
		async publishFromSession(session, callId, text, kind = "finding") {
			validateText("context entry", text, this.limits.maxEntryBytes);
			const assignment = this.assignmentFor(session);
			if (assignment === void 0) throw new TaskSessionNotAssignedError(session.id);
			const table = this.requireTasks();
			if (table.get(assignment.taskId) === void 0) throw new TaskNotFoundError(assignment.taskId);
			let published;
			let deduplicated = false;
			const record = await table.update(assignment.taskId, (current) => {
				if (current.status === "closed") throw new TaskClosedError(assignment.taskId);
				const existing = current.entries.find((entry) => entry.source.kind === "session" && entry.source.sessionId === session.id && entry.source.sessionCreatedAt === session.header.createdAt && entry.source.callId === callId);
				if (existing !== void 0) {
					if (existing.text !== text || (existing.kind ?? "finding") !== kind) throw new TaskContextIdempotencyConflictError(assignment.taskId, callId);
					published = existing;
					deduplicated = true;
					return current;
				}
				const revision = nextRevision(assignment.taskId, current.revision);
				const entry = {
					id: randomUUID(),
					revision,
					kind,
					verification: "unverified",
					text,
					source: {
						kind: "session",
						sessionId: session.id,
						sessionCreatedAt: session.header.createdAt,
						callId
					},
					createdAt: Date.now()
				};
				published = entry;
				return {
					...current,
					revision,
					entries: [...current.entries, entry].slice(-this.limits.maxEntries),
					updatedAt: entry.createdAt
				};
			});
			/* v8 ignore next -- KvTable.update invokes the callback exactly once before resolving. */
			if (published === void 0) throw new Error("task publication committed without an entry");
			return Object.freeze({
				task: snapshotTask(assignment.taskId, record),
				entry: snapshotEntry(published),
				deduplicated
			});
		}
		validateStoredRows() {
			const tasks = this.requireTasks();
			for (const [id, record] of tasks.entries()) {
				validateText(`stored task '${id}' title`, record.title, this.limits.maxTitleBytes);
				validateText(`stored task '${id}' objective`, record.objective, this.limits.maxObjectiveBytes);
				validateOptionalText(`stored task '${id}' acceptance criteria`, record.acceptanceCriteria ?? "", this.limits.maxObjectiveBytes);
				validateOptionalText(`stored task '${id}' owner`, record.owner ?? "", this.limits.maxTitleBytes);
				if (record.entries.length > this.limits.maxEntries) throw new RangeError(`stored task '${id}' has ${record.entries.length} context entries; maximum is ${this.limits.maxEntries}`);
				for (const entry of record.entries) validateText(`stored task '${id}' context entry '${entry.id}'`, entry.text, this.limits.maxEntryBytes);
			}
			for (const [sessionId, assignment] of this.requireAssignments().entries()) if (tasks.get(assignment.taskId) === void 0) throw new Error(`task assignment for session '${sessionId}' references missing task '${assignment.taskId}'`);
		}
		/** Dedicated plugin RPC avoids relying on build-time Typert client contributions. */
		async handleRpc(endpoint, payload) {
			try {
				const args = payload !== null && typeof payload === "object" && !Array.isArray(payload) ? payload.args : void 0;
				if (args === null || typeof args !== "object" || Array.isArray(args)) throw new TypeError("task rpc payload requires a plain args object");
				const named = args;
				let value;
				switch (endpoint) {
					case "create":
						value = await this.create(named.input);
						break;
					case "get":
						value = this.get(named.id);
						break;
					case "list":
						value = this.list();
						break;
					case "update":
						value = await this.update(named.id, named.expectedRevision, named.input);
						break;
					case "remove":
						value = await this.remove(named.id, named.expectedRevision);
						break;
					case "listAssignments":
						value = this.listAssignments();
						break;
					case "assignSession":
						value = await this.assignSession(named.sessionId, named.taskId);
						break;
					case "unassignSession":
						value = await this.unassignSession(named.sessionId);
						break;
					case "getAssignment":
						value = this.getAssignment(named.sessionId);
						break;
					case "getTaskForSession":
						value = await this.getTaskForSession(named.sessionId);
						break;
					case "readSessionTranscript":
						value = await this.readSessionTranscript(named.taskId, named.sessionId, named.beforeSeq);
						break;
					case "addMemory":
						value = await this.addMemory(named.id, named.expectedRevision, named.input);
						break;
					case "setMemoryVerification":
						value = await this.setMemoryVerification(named.id, named.entryId, named.expectedRevision, named.verification);
						break;
					default: throw new Error(`unknown task rpc method '${endpoint}'`);
				}
				return {
					ok: true,
					value
				};
			} catch (cause) {
				return {
					ok: false,
					error: {
						code: "internal",
						message: cause instanceof Error ? cause.message : String(cause),
						details: {}
					}
				};
			}
		}
		async inspectSession(sessionId) {
			const live = this.ctx.sessions.get(sessionId);
			if (live !== void 0) return {
				header: live.header,
				events: live.events
			};
			if (!(await this.ctx.sessionPersistence.list()).some((header) => header.id === sessionId)) throw new Error(`task: session '${sessionId}' does not exist`);
			const inspected = await this.ctx.sessionPersistence.inspect(sessionId);
			return {
				header: inspected.meta,
				events: inspected.events
			};
		}
		snapshotAssignment(sessionId, record) {
			return Object.freeze({
				sessionId,
				...record
			});
		}
		enqueueAssignment(operation) {
			const result = this.assignmentTail.then(operation);
			this.assignmentTail = result.then(() => void 0, () => void 0);
			return result;
		}
		requireTasks() {
			if (this.tasksTable === void 0) throw new Error("task store is not initialized");
			return this.tasksTable;
		}
		requireAssignments() {
			if (this.assignmentsTable === void 0) throw new Error("task store is not initialized");
			return this.assignmentsTable;
		}
	};
})();
//#endregion
export { TaskRevisionConflictError as a, TaskStore as c, taskAssignmentRecordSchema as d, taskContextEntryRecordSchema as f, TaskNotFoundError as i, projectTaskTranscript as l, taskRecordSchema as m, TaskContextIdempotencyConflictError as n, TaskSessionNotAssignedError as o, taskDomainSpec as p, TaskId as r, TaskSessionReassignmentError as s, TaskClosedError as t, projectTaskTranscriptPage as u };

//# sourceMappingURL=task-D7Hdkr6I.mjs.map