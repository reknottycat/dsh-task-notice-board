/** Durable storage-domain declaration for Task records and Session assignments. */
import { z } from 'zod';
import { CallId } from '@deepseek-ai/dsh-llm';
import { SessionId } from '@deepseek-ai/dsh-session';
import type { TaskContextEntryId, TaskId } from './types.ts';
/** Durable schema for one advisory Session update. */
export declare const taskContextEntryRecordSchema: z.ZodObject<{
    id: z.ZodPipe<z.ZodString, z.ZodTransform<TaskContextEntryId, string>>;
    revision: z.ZodNumber;
    kind: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"summary">, z.ZodLiteral<"decision">, z.ZodLiteral<"finding">, z.ZodLiteral<"blocker">, z.ZodLiteral<"evidence">, z.ZodLiteral<"handoff">]>>;
    verification: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"unverified">, z.ZodLiteral<"verified">, z.ZodLiteral<"superseded">]>>;
    text: z.ZodString;
    source: z.ZodUnion<readonly [z.ZodObject<{
        kind: z.ZodLiteral<"session">;
        sessionId: z.ZodPipe<z.ZodString, z.ZodTransform<SessionId, string>>;
        sessionCreatedAt: z.ZodNumber;
        callId: z.ZodPipe<z.ZodString, z.ZodTransform<CallId, string>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"user">;
    }, z.core.$strip>]>;
    createdAt: z.ZodNumber;
}, z.core.$strip>;
/** Stored advisory context entry. */
export type TaskContextEntryRecord = z.infer<typeof taskContextEntryRecordSchema>;
/** Durable Task row with its bounded retained context. */
export declare const taskRecordSchema: z.ZodObject<{
    workspaceId: z.ZodOptional<z.ZodString>;
    key: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    objective: z.ZodString;
    acceptanceCriteria: z.ZodOptional<z.ZodString>;
    owner: z.ZodOptional<z.ZodString>;
    status: z.ZodUnion<readonly [z.ZodLiteral<"open">, z.ZodLiteral<"closed">]>;
    boardStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"backlog">, z.ZodLiteral<"in_progress">, z.ZodLiteral<"review">, z.ZodLiteral<"done">]>>;
    archivedAt: z.ZodOptional<z.ZodNumber>;
    revision: z.ZodNumber;
    entries: z.ZodArray<z.ZodObject<{
        id: z.ZodPipe<z.ZodString, z.ZodTransform<TaskContextEntryId, string>>;
        revision: z.ZodNumber;
        kind: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"summary">, z.ZodLiteral<"decision">, z.ZodLiteral<"finding">, z.ZodLiteral<"blocker">, z.ZodLiteral<"evidence">, z.ZodLiteral<"handoff">]>>;
        verification: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"unverified">, z.ZodLiteral<"verified">, z.ZodLiteral<"superseded">]>>;
        text: z.ZodString;
        source: z.ZodUnion<readonly [z.ZodObject<{
            kind: z.ZodLiteral<"session">;
            sessionId: z.ZodPipe<z.ZodString, z.ZodTransform<SessionId, string>>;
            sessionCreatedAt: z.ZodNumber;
            callId: z.ZodPipe<z.ZodString, z.ZodTransform<CallId, string>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"user">;
        }, z.core.$strip>]>;
        createdAt: z.ZodNumber;
    }, z.core.$strip>>;
    createdAt: z.ZodNumber;
    updatedAt: z.ZodNumber;
}, z.core.$strip>;
/** Stored Task row. */
export type TaskRecord = z.infer<typeof taskRecordSchema>;
/** Durable Session-to-Task assignment fenced to one Session lifecycle. */
export declare const taskAssignmentRecordSchema: z.ZodObject<{
    taskId: z.ZodPipe<z.ZodString, z.ZodTransform<TaskId, string>>;
    sessionCreatedAt: z.ZodNumber;
    assignedAt: z.ZodNumber;
}, z.core.$strip>;
/** Stored assignment row keyed by Session id. */
export type TaskAssignmentRecord = z.infer<typeof taskAssignmentRecordSchema>;
/** One Task table and one independently keyed Session assignment table. */
export declare const taskDomainSpec: {
    name: string;
    version: number;
    tables: {
        tasks: import("@deepseek-ai/dsh-storage-domain").DomainTableSpec<TaskId, {
            title: string;
            objective: string;
            status: "open" | "closed";
            revision: number;
            entries: {
                id: TaskContextEntryId;
                revision: number;
                text: string;
                source: {
                    kind: "session";
                    sessionId: SessionId;
                    sessionCreatedAt: number;
                    callId: CallId;
                } | {
                    kind: "user";
                };
                createdAt: number;
                kind?: "summary" | "decision" | "finding" | "blocker" | "evidence" | "handoff" | undefined;
                verification?: "unverified" | "verified" | "superseded" | undefined;
            }[];
            createdAt: number;
            updatedAt: number;
            workspaceId?: string | undefined;
            key?: string | undefined;
            acceptanceCriteria?: string | undefined;
            owner?: string | undefined;
            boardStatus?: "backlog" | "in_progress" | "review" | "done" | undefined;
            archivedAt?: number | undefined;
        }>;
        assignments: import("@deepseek-ai/dsh-storage-domain").DomainTableSpec<SessionId, {
            taskId: TaskId;
            sessionCreatedAt: number;
            assignedAt: number;
        }>;
    };
};
