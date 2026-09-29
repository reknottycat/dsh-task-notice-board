# PATCHES.md — reknottycat DSH 0.1.7-rc.2 adaptation

Upstream: [`dsh-task-notice-board@0.7.0`](https://github.com/SLin-code/dsh-task-notice-board)
(author: [SLin-code](https://github.com/SLin-code/dsh-task-notice-board), MIT)

This tree is the upstream `0.7.0` build output plus the patches below. Target
engine: DeepSeek Harness `0.1.7-rc.2` (the engine shipped in
`reknottycat/dsh-mobile-apk`, running on the user's vivo PA2573 tablet).

---

## P1 — `dist/task-*.mjs`: resolve the tool-call id brand through the namespace

**Symptom.** The engine booted but silently skipped the plugin:

```
dsh: 1 third-party plugin failed to load during boot and will be skipped;
the engine continues. Broken: dsh-task-notice-board
(dsh-mobile third-party boot isolation (G3))
```

**Root cause** (recovered by importing the plugin entry directly under the
profile's own `node_modules`, because the G3 isolation wrapper catches the boot
error and discards it without logging the reason):

```
SyntaxError: The requested module '@deepseek-ai/dsh-llm' does not provide an
export named 'CallId'
  at dist/task-D7Hdkr6I.mjs:7
  import { CallId } from "@deepseek-ai/dsh-llm";
```

DSH renamed the tool-call id brand. `@deepseek-ai/dsh-llm@0.1.7-rc.2` exports
`ToolCallId` (its `lib/index.js` export list) and no longer exports `CallId`.
Because this is a **named** import, it is a link-time `SyntaxError`, not a
runtime `undefined` — the whole plugin fails to load.

The same rename is already documented in the sibling
`relay-dsh-plugin-codex` package's `dsh-compat.mjs`:

```js
const create = Reflect.get(llm, 'ToolCallId') ?? Reflect.get(llm, 'CallId');
```

**Patch** (`dist/task-D7Hdkr6I.mjs`, top of file):

```diff
-import { CallId } from "@deepseek-ai/dsh-llm";
+import * as _dshLlm from "@deepseek-ai/dsh-llm";
+const CallId = Reflect.get(_dshLlm, "ToolCallId") ?? Reflect.get(_dshLlm, "CallId");
+if (typeof CallId !== "function") throw new Error("DSH dsh-llm exposes neither ToolCallId() nor CallId()");
```

The imported `CallId` is referenced exactly once, at
`callId: z.string().min(1).transform(CallId)`; every other `callId` in the file is
an unrelated local variable or parameter. The namespace form keeps the plugin
working on both the old and new DSH generations.

> Source-level equivalent, for an upstream PR:
> `src/…/task/spec.ts` — `import { ToolCallId as CallId } from '@deepseek-ai/dsh-llm'`.

## P2 — `package.json`: drop the `prepare` build hook

This tree ships prebuilt `dist/` and no `src/`. pnpm runs `prepare` for
git-sourced dependencies, so upstream's `"prepare": "pnpm run build"` would fail
the install outright. The `build*`/`clean`/`check` scripts go with it; `typecheck`
and `test` are kept.

## P3 — version

`0.7.0` → `0.7.0-mavis.1`.

Peer ranges are left untouched: they are all `^0.1.0-rc.7`, which
`0.1.7-rc.2` already satisfies.

---

## Verified on device

* Engine `@deepseek-ai/dsh@0.1.7-rc.2`, Node `v24.18.0`, profile `web`.
* Install: `dsh plugin add github:reknottycat/dsh-task-notice-board`.
