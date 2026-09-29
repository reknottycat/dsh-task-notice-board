window.__ModuleLoader__.load({
	id: "dsh-task-notice-board",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		//#endregion
		//#region src/client/locales.ts
		const en = {
			"sidebar.action.label": "Task Control Center",
			"sidebar.action.tooltip": "Open Task collaboration",
			"modal.title": "Task Collaboration",
			"modal.close": "Close",
			"nav.overview": "CONTROL CENTER",
			"nav.workspaces": "WORKSPACES",
			"nav.allTasks": "All Tasks",
			"nav.archived": "Archived",
			"nav.legacy": "Unassigned workspace",
			"header.taskBoard": "Task Board",
			"header.taskBoardHint": "Organize work by Task, then run collaborating Sessions under it.",
			"header.sessionBoard": "Session Board",
			"header.archivedTasks": "Archived Tasks",
			"header.archivedTasksHint": "Archived Tasks leave the active board. Their DSH Sessions are archived too.",
			"button.refresh": "Refresh",
			"button.newTask": "New Task",
			"button.newSession": "New Session",
			"button.linkCurrent": "Link current blank Session",
			"button.back": "Task Board",
			"button.cancel": "Cancel",
			"button.create": "Create Task",
			"button.creating": "Creating…",
			"button.addMemory": "Add memory",
			"button.openSession": "Open",
			"button.openTask": "Open Task",
			"button.verify": "Verify",
			"button.supersede": "Supersede",
			"button.archiveTask": "Archive Task & Sessions",
			"button.restoreTask": "Restore Task",
			"button.deleteTask": "Delete Task",
			"board.backlog": "To do",
			"board.in_progress": "In progress",
			"board.review": "Needs you",
			"board.done": "Done",
			"board.empty": "No Tasks in this lane.",
			"task.sessions": "{count} Sessions",
			"task.memories": "{count} memories",
			"task.owner": "Owner: {owner}",
			"task.unassigned": "Unassigned",
			"task.updated": "Updated {when}",
			"task.objective": "Objective",
			"task.acceptance": "Acceptance criteria",
			"task.status": "Task lane",
			"task.statusLocked": "Resolve the pending Session interaction before changing this status.",
			"task.detailLabel": "Task workspace",
			"task.archivedAt": "Archived {when}",
			"session.ready": "Ready to continue",
			"session.running": "Running",
			"session.attention": "Needs you",
			"session.ended": "Ended",
			"session.empty": "No Sessions in this lane.",
			"session.approval": "Waiting for approval",
			"session.question": "Waiting for answer",
			"session.planReview": "Waiting for plan review",
			"session.idle": "Ready",
			"session.completed": "Completed",
			"session.archived": "Archived",
			"session.archivedHint": "This Session is archived in DSH and is available here as read-only metadata.",
			"session.activeCount": "{count} active",
			"session.archivedCount": "{count} archived",
			"session.archivedGroup": "Archived Sessions",
			"session.archivedGroupHint": "Kept under this Task for reference. Select a Session to read its archived conversation here.",
			"session.idLabel": "Session ID",
			"session.viewTranscript": "View conversation",
			"session.taskLabel": "Task",
			"session.returnToTask": "Return to task: {title}",
			"session.returnToTaskHint": "Open this Session’s owning Task in the control center",
			"transcript.title": "Archived conversation",
			"transcript.hint": "Read-only history from this Session. Internal context, reasoning, and tool details are hidden.",
			"transcript.close": "Close conversation",
			"transcript.loading": "Loading conversation…",
			"transcript.loadOlder": "Load older messages",
			"transcript.empty": "This Session has no visible conversation messages.",
			"transcript.user": "You",
			"transcript.assistant": "Assistant",
			"transcript.images": "{count} image(s)",
			"transcript.tool": "Used {name}",
			"transcript.truncated": "Long message truncated",
			"memory.title": "Task long-term memory",
			"memory.hint": "Shared with every Session under this Task. Raw transcripts are never synced.",
			"memory.empty": "No durable memory yet.",
			"memory.sourceUser": "User",
			"memory.sourceSession": "Session {session}",
			"memory.unverified": "Unverified",
			"memory.verified": "Verified",
			"memory.superseded": "Superseded",
			"memory.kind.summary": "Summary",
			"memory.kind.decision": "Decision",
			"memory.kind.finding": "Finding",
			"memory.kind.blocker": "Blocker",
			"memory.kind.evidence": "Evidence",
			"memory.kind.handoff": "Handoff",
			"form.workspace": "Workspace",
			"form.title": "Title",
			"form.titlePlaceholder": "What needs to be done?",
			"form.objective": "Objective",
			"form.objectivePlaceholder": "The outcome every collaborating Session should work toward.",
			"form.acceptance": "Acceptance criteria",
			"form.acceptancePlaceholder": "How will you know the Task is complete?",
			"form.owner": "Owner",
			"form.ownerPlaceholder": "Optional person or team",
			"form.memoryKind": "Type",
			"form.memoryText": "Memory",
			"form.memoryPlaceholder": "A durable decision, fact, blocker, or handoff—not a transcript.",
			"notice.noWorkspace": "Create or connect a DSH Workspace before creating a Task.",
			"notice.pending": "{count} Sessions need your attention",
			"archive.empty": "No archived Tasks.",
			"archive.title": "Archive Task & Sessions?",
			"archive.message": "“{title}” will leave the active Task Board.",
			"archive.sessions": "{sessions} linked DSH Sessions will be archived and hidden from DSH grouping surfaces.",
			"archive.restoreHint": "Restoring the Task later will not unarchive those DSH Sessions.",
			"archive.partialFailure": "The Task is archived, but {failed} Sessions could not be archived. Open the Task and retry.",
			"archive.syncPendingTitle": "Session archive is incomplete",
			"archive.syncPending": "{count} linked Sessions are still active in DSH.",
			"archive.retry": "Retry Session archive",
			"archive.confirm": "Archive Task & Sessions",
			"delete.title": "Delete Task?",
			"delete.message": "This permanently deletes “{title}” from the plugin.",
			"delete.impact": "{memories} Task memories and links to {sessions} Sessions will be removed.",
			"delete.keepSessions": "The DSH Sessions and their original transcripts will not be deleted.",
			"delete.confirm": "Delete Task"
		};
		const zh = {
			"sidebar.action.label": "任务控制台",
			"sidebar.action.tooltip": "打开任务协作控制台",
			"modal.title": "任务协作",
			"modal.close": "关闭",
			"nav.overview": "控制台",
			"nav.workspaces": "工作区",
			"nav.allTasks": "全部任务",
			"nav.archived": "已归档",
			"nav.legacy": "未归属工作区",
			"header.taskBoard": "任务看板",
			"header.taskBoardHint": "以任务组织工作，并在同一任务下运行多个协作会话。",
			"header.sessionBoard": "会话看板",
			"header.archivedTasks": "已归档任务",
			"header.archivedTasksHint": "归档任务会离开活跃看板，其关联 Session 也会在 DSH 中归档。",
			"button.refresh": "刷新",
			"button.newTask": "新建任务",
			"button.newSession": "新建会话",
			"button.linkCurrent": "关联当前空白会话",
			"button.back": "返回任务看板",
			"button.cancel": "取消",
			"button.create": "创建任务",
			"button.creating": "创建中…",
			"button.addMemory": "添加记忆",
			"button.openSession": "打开",
			"button.openTask": "打开任务",
			"button.verify": "标记已验证",
			"button.supersede": "标记已过期",
			"button.archiveTask": "归档任务及 Session",
			"button.restoreTask": "恢复任务",
			"button.deleteTask": "删除任务",
			"board.backlog": "待办",
			"board.in_progress": "进行中",
			"board.review": "等你处理",
			"board.done": "已完成",
			"board.empty": "这一列还没有任务。",
			"task.sessions": "{count} 个会话",
			"task.memories": "{count} 条记忆",
			"task.owner": "负责人：{owner}",
			"task.unassigned": "未分配",
			"task.updated": "更新于 {when}",
			"task.objective": "任务目标",
			"task.acceptance": "验收标准",
			"task.status": "任务状态",
			"task.statusLocked": "请先处理 Session 中等待授权、回答或计划确认的事项。",
			"task.detailLabel": "任务工作区",
			"task.archivedAt": "归档于 {when}",
			"session.ready": "可继续",
			"session.running": "运行中",
			"session.attention": "等你处理",
			"session.ended": "已结束",
			"session.empty": "这一列还没有会话。",
			"session.approval": "等待授权",
			"session.question": "等待回答",
			"session.planReview": "等待确认计划",
			"session.idle": "可以继续",
			"session.completed": "已完成",
			"session.archived": "已归档",
			"session.archivedHint": "该 Session 已在 DSH 中归档，仅在所属任务内保留只读信息。",
			"session.activeCount": "{count} 个活跃",
			"session.archivedCount": "{count} 个已归档",
			"session.archivedGroup": "已归档 Session",
			"session.archivedGroupHint": "保留在所属任务中供回顾；选择 Session 可直接查看归档对话。",
			"session.idLabel": "Session ID",
			"session.viewTranscript": "查看对话",
			"session.taskLabel": "返回任务",
			"session.returnToTask": "返回任务：{title}",
			"session.returnToTaskHint": "在任务控制台中打开该 Session 所属的任务",
			"transcript.title": "归档对话",
			"transcript.hint": "这里显示该 Session 的只读历史；内部上下文、推理过程和工具细节不会展示。",
			"transcript.close": "关闭对话",
			"transcript.loading": "正在加载对话…",
			"transcript.loadOlder": "加载更早消息",
			"transcript.empty": "该 Session 没有可展示的对话消息。",
			"transcript.user": "你",
			"transcript.assistant": "助手",
			"transcript.images": "{count} 张图片",
			"transcript.tool": "使用了 {name}",
			"transcript.truncated": "长消息已截断",
			"memory.title": "任务长期记忆",
			"memory.hint": "同步给本任务下的所有会话；不会同步原始对话记录。",
			"memory.empty": "暂无长期记忆。",
			"memory.sourceUser": "用户",
			"memory.sourceSession": "会话 {session}",
			"memory.unverified": "未验证",
			"memory.verified": "已验证",
			"memory.superseded": "已过期",
			"memory.kind.summary": "进展摘要",
			"memory.kind.decision": "关键决策",
			"memory.kind.finding": "发现（旧记录）",
			"memory.kind.blocker": "当前阻塞",
			"memory.kind.evidence": "证据（旧记录）",
			"memory.kind.handoff": "交接说明",
			"form.workspace": "工作区",
			"form.title": "任务标题",
			"form.titlePlaceholder": "需要完成什么？",
			"form.objective": "任务目标",
			"form.objectivePlaceholder": "所有协作会话共同努力的最终结果。",
			"form.acceptance": "验收标准",
			"form.acceptancePlaceholder": "满足什么条件才算任务完成？",
			"form.owner": "负责人",
			"form.ownerPlaceholder": "可选：人员或团队",
			"form.memoryKind": "记忆类型",
			"form.memoryText": "记忆内容",
			"form.memoryPlaceholder": "记录可长期复用的决策、事实、阻塞或交接信息，不要粘贴原始对话。",
			"notice.noWorkspace": "请先在 DSH 中连接一个工作区，再创建任务。",
			"notice.pending": "{count} 个会话需要你处理",
			"archive.empty": "暂无已归档任务。",
			"archive.title": "归档任务及 Session？",
			"archive.message": "“{title}”将离开活跃任务看板。",
			"archive.sessions": "其关联的 {sessions} 个 DSH Session 将一并归档，并从 DSH 会话分组中隐藏。",
			"archive.restoreHint": "之后恢复 Task 时，不会自动恢复这些 DSH Session。",
			"archive.partialFailure": "任务已归档，但有 {failed} 个 Session 归档失败。可打开该任务后重试。",
			"archive.syncPendingTitle": "Session 归档尚未完成",
			"archive.syncPending": "还有 {count} 个关联 Session 在 DSH 中处于活跃状态。",
			"archive.retry": "重试归档 Session",
			"archive.confirm": "确认归档任务及 Session",
			"delete.title": "删除任务？",
			"delete.message": "这会从插件中永久删除“{title}”。",
			"delete.impact": "将删除 {memories} 条任务长期记忆，并解除与 {sessions} 个 Session 的关系。",
			"delete.keepSessions": "DSH 中的 Session 和原始对话不会被删除。",
			"delete.confirm": "确认删除任务"
		};
		function interpolate(template, values) {
			return template.replace(/\{(\w+)\}/g, (_match, name) => Object.hasOwn(values, name) ? String(values[name]) : `{${name}}`);
		}
		//#endregion
		//#region src/client/task-board-navigation.ts
		let request = null;
		let revision = 0;
		const listeners = /* @__PURE__ */ new Set();
		let ownershipRevision = 0;
		const ownershipListeners = /* @__PURE__ */ new Set();
		/** Publish a request to open the Task Board directly at one Task. */
		function requestTaskBoardTask(taskId) {
			revision += 1;
			request = Object.freeze({
				revision,
				taskId
			});
			for (const listener of listeners) listener();
		}
		/** Snapshot reader for React's external-store contract. */
		function getTaskBoardOpenRequest() {
			return request;
		}
		/** Subscribe to Task Board navigation requests. */
		function subscribeTaskBoardOpenRequest(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
		/** Invalidate cached Session-to-Task ownership after a local Task mutation. */
		function invalidateTaskOwnership() {
			ownershipRevision += 1;
			for (const listener of ownershipListeners) listener();
		}
		/** Snapshot reader for Session-to-Task ownership invalidation. */
		function getTaskOwnershipRevision() {
			return ownershipRevision;
		}
		/** Subscribe to Session-to-Task ownership invalidation. */
		function subscribeTaskOwnership(listener) {
			ownershipListeners.add(listener);
			return () => {
				ownershipListeners.delete(listener);
			};
		}
		//#endregion
		//#region \0dsh-css:/data/data/com.dsharnessmobile.shell/files/home/.local/share/pnpm/store/v10/tmp/_tmp_8739_7f5bec9718c31668990e81afb8151345/src/client/TaskBoardModal.module.css.mjs
		const css$2 = ".pa_7GW_dialog{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 72%, transparent);border-radius:20px;flex-direction:column;width:min(1480px,100vw - 32px);max-width:none;height:min(940px,100vh - 32px);max-height:none;padding:0;display:flex;overflow:hidden;box-shadow:0 24px 80px #0f172a38,0 3px 12px #0f172a14}.pa_7GW_content{flex-direction:column;flex:1;gap:0;height:auto;min-height:0;padding:0;display:flex;overflow:hidden}.pa_7GW_content>div:last-child{flex:1;min-height:0;overflow:hidden}.pa_7GW_shell{background:radial-gradient(circle at 76% 2%, #457dff12, transparent 32%), radial-gradient(circle at 48% 88%, #8b5cf60d, transparent 34%), var(--dsw-alias-bg-layer-1,#fff);height:100%;min-height:0;color:var(--dsw-alias-label-primary,#1f2328);grid-template-columns:272px minmax(0,1fr);display:grid}.pa_7GW_sidebar{border-right:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 68%, transparent);background:linear-gradient(160deg, #ffffff94, transparent 40%), color-mix(in srgb, var(--dsw-alias-bg-layer-2,#f6f8fa) 92%, #eef4ff 8%);min-width:0;padding:24px 14px;overflow:auto;box-shadow:inset -1px 0 #ffffff75}.pa_7GW_navLabel{color:var(--dsw-alias-label-tertiary,#8c959f);letter-spacing:.11em;margin:20px 10px 8px;font-size:9px;font-weight:700}.pa_7GW_navLabel:first-child{margin-top:2px}.pa_7GW_navItem{width:100%;color:inherit;text-align:left;font:inherit;cursor:pointer;background:0 0;border:0;border-radius:10px;justify-content:space-between;align-items:center;gap:8px;padding:9px 10px;font-size:12px;transition:background .15s,color .15s,transform .15s,box-shadow .15s;display:flex}.pa_7GW_navItem:hover{background:color-mix(in srgb, var(--dsw-alias-bg-layer-3,#eaeef2) 78%, transparent);transform:translate(1px)}.pa_7GW_navItemActive{color:var(--dsw-alias-label-accent,#0969da);background:linear-gradient(105deg,#266fff26,#8b5cf614);font-weight:650;box-shadow:inset 0 0 0 1px #266fff1f}.pa_7GW_navText{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.pa_7GW_count{text-align:center;min-width:22px;color:var(--dsw-alias-label-secondary,#656d76);font-variant-numeric:tabular-nums;background:#7f7f7f14;border-radius:99px;flex:none;padding:1px 5px;font-size:10px}.pa_7GW_workspaceList{flex-direction:column;gap:2px;display:flex}.pa_7GW_treeGroup,.pa_7GW_taskTreeGroup{min-width:0}.pa_7GW_treeLabel{align-items:center;gap:5px;min-width:0;display:flex}.pa_7GW_chevron{width:12px;color:var(--dsw-alias-label-tertiary,#8c959f);flex:none;font-size:10px}.pa_7GW_workspaceRow{font-weight:600}.pa_7GW_taskTree{border-left:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 74%, transparent);flex-direction:column;gap:1px;margin:3px 0 7px 9px;padding-left:8px;display:flex}.pa_7GW_taskTreeRow{padding-block:6px;font-size:12px;font-weight:500}.pa_7GW_sessionTree{flex-direction:column;gap:1px;margin:1px 0 4px 20px;display:flex}.pa_7GW_sessionTreeRow{width:100%;min-width:0;color:var(--dsw-alias-label-secondary,#656d76);text-align:left;font:inherit;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;gap:7px;padding:5px 7px;font-size:11px;display:flex}.pa_7GW_sessionTreeRow:hover{background:var(--dsw-alias-bg-layer-3,#eaeef2);color:var(--dsw-alias-label-primary,#1f2328)}.pa_7GW_sessionTreeRowArchived{cursor:default;opacity:.72}.pa_7GW_sessionTreeRowArchived:hover{color:var(--dsw-alias-label-secondary,#656d76);background:0 0}.pa_7GW_archivedMiniBadge{color:var(--dsw-alias-label-tertiary,#8c959f);background:#7f7f7f1a;border-radius:99px;flex:none;padding:1px 4px;font-size:8px}.pa_7GW_sessionDot{background:#8c959f;border-radius:50%;flex:none;width:7px;height:7px}.pa_7GW_sessionDot_running{background:#1f883d;box-shadow:0 0 0 2px #1f883d24}.pa_7GW_sessionDot_attention{background:#bf8700;box-shadow:0 0 0 2px #bf870024}.pa_7GW_sessionDot_ended{background:#8c959f}.pa_7GW_sessionDot_ready{background:#0969da}.pa_7GW_sessionDot_archived{background:#8c959f;box-shadow:0 0 0 2px #8c959f1f}.pa_7GW_attentionBanner{color:#6e4b00;background:linear-gradient(135deg,#fff8c5eb,#ffefa9a3);border:1px solid #d2992273;border-radius:11px;margin:10px 4px;padding:9px 10px;font-size:11px;line-height:16px;box-shadow:0 5px 18px #bf870014}.pa_7GW_main{min-width:0;min-height:0;position:relative;overflow:auto}.pa_7GW_surface{box-sizing:border-box;min-width:820px;min-height:100%;padding:30px 28px 96px}.pa_7GW_error,.pa_7GW_info{border-radius:8px;margin:14px 26px 0;padding:9px 12px;font-size:12px}.pa_7GW_error{background:var(--dsw-alias-bg-danger-subtle,#ffebe9);border:1px solid var(--dsw-alias-border-danger,#ff8182);color:var(--dsw-alias-label-danger,#cf222e)}.pa_7GW_info{background:var(--dsw-alias-bg-info-subtle,#ddf4ff);border:1px solid var(--dsw-alias-border-info,#54aeff);margin:0 0 16px}.pa_7GW_topbar,.pa_7GW_taskHeader{justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:26px;display:flex}.pa_7GW_topbar h2,.pa_7GW_taskHeader h2{letter-spacing:-.035em;margin:0;font-size:24px;line-height:30px}.pa_7GW_topbar p{color:var(--dsw-alias-label-secondary,#656d76);margin:7px 0 0;font-size:12px}.pa_7GW_actions{flex-wrap:wrap;flex:none;justify-content:flex-end;align-items:center;gap:8px;display:flex}.pa_7GW_taskBoard,.pa_7GW_sessionBoard{grid-template-columns:repeat(4,minmax(180px,1fr));align-items:start;gap:15px;display:grid}.pa_7GW_column{--lane-color:#8b95a5;--lane-soft:#8b95a514;border:1px solid color-mix(in srgb, var(--lane-color) 18%, var(--dsw-alias-border-primary,#d8dee4));background:color-mix(in srgb, var(--dsw-alias-bg-layer-2,#f6f8fa) 94%, var(--lane-color) 6%);border-radius:16px;min-width:0;overflow:hidden;box-shadow:inset 0 1px #ffffff8c,0 5px 24px #1f23280a}.pa_7GW_lane_backlog{--lane-color:#7c8aa0;--lane-soft:#7c8aa017}.pa_7GW_lane_in_progress{--lane-color:#2f6feb;--lane-soft:#2f6feb17}.pa_7GW_lane_review{--lane-color:#d18b00;--lane-soft:#d18b001a}.pa_7GW_lane_done{--lane-color:#2b9a66;--lane-soft:#2b9a6617}.pa_7GW_sessionLane_ready{--lane-color:#6f7f95;--lane-soft:#6f7f9517}.pa_7GW_sessionLane_running{--lane-color:#2f6feb;--lane-soft:#2f6feb17}.pa_7GW_sessionLane_attention{--lane-color:#d18b00;--lane-soft:#d18b001a}.pa_7GW_sessionLane_ended{--lane-color:#2b9a66;--lane-soft:#2b9a6617}.pa_7GW_columnHeader{border-bottom:1px solid color-mix(in srgb, var(--lane-color) 13%, transparent);background:linear-gradient(180deg, var(--lane-soft), transparent);justify-content:space-between;align-items:center;padding:13px 14px;font-size:12px;font-weight:680;display:flex}.pa_7GW_columnTitle{align-items:center;gap:8px;display:inline-flex}.pa_7GW_laneDot{background:var(--lane-color);width:8px;height:8px;box-shadow:0 0 0 4px color-mix(in srgb, var(--lane-color) 13%, transparent);border-radius:50%}.pa_7GW_columnCount{background:color-mix(in srgb, var(--lane-color) 11%, transparent);min-width:19px;color:color-mix(in srgb, var(--lane-color) 84%, var(--dsw-alias-label-primary,#1f2328));text-align:center;font-variant-numeric:tabular-nums;border-radius:99px;padding:2px 6px;font-size:10px}.pa_7GW_columnBody{background:linear-gradient(#0000,#ffffff2e);flex-direction:column;gap:11px;min-height:150px;max-height:calc(100vh - 255px);padding:11px;display:flex;overflow:auto}.pa_7GW_sessionBoard .pa_7GW_columnBody{max-height:290px}.pa_7GW_empty{color:var(--dsw-alias-label-tertiary,#8c959f);text-align:center;padding:26px 10px;font-size:11px;line-height:16px}.pa_7GW_taskCard,.pa_7GW_sessionCard,.pa_7GW_memoryCard{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 72%, transparent);background:var(--dsw-alias-bg-layer-1,#fff);border-radius:14px;box-shadow:0 6px 20px #1f23280d,0 1px 3px #1f23280a}.pa_7GW_taskCard{transition:transform .17s,border-color .17s,box-shadow .17s;position:relative;overflow:hidden}.pa_7GW_taskCard:before{background:var(--card-lane,#7c8aa0);content:\"\";width:3px;position:absolute;inset:0 auto 0 0}.pa_7GW_cardLane_backlog{--card-lane:#7c8aa0}.pa_7GW_cardLane_in_progress{--card-lane:#2f6feb}.pa_7GW_cardLane_review{--card-lane:#d18b00}.pa_7GW_cardLane_done{--card-lane:#2b9a66}.pa_7GW_taskCard:hover{border-color:color-mix(in srgb, var(--card-lane,#2f6feb) 42%, var(--dsw-alias-border-primary,#d8dee4));transform:translateY(-2px);box-shadow:0 12px 28px #1f232817,0 2px 5px #1f23280d}.pa_7GW_taskCardAttention,.pa_7GW_sessionCardAttention{border-color:#d2992299;box-shadow:inset 3px 0 #d29922,0 7px 22px #bf870014}.pa_7GW_cardMain{width:100%;color:inherit;text-align:left;cursor:pointer;font:inherit;background:0 0;border:0;padding:16px 16px 11px 18px}.pa_7GW_cardMain p{color:var(--dsw-alias-label-secondary,#656d76);-webkit-line-clamp:3;-webkit-box-orient:vertical;margin:8px 0 14px;font-size:12px;line-height:18px;display:-webkit-box;overflow:hidden}.pa_7GW_cardTitle{letter-spacing:-.01em;font-size:15px;font-weight:680;line-height:20px}.pa_7GW_cardMeta{color:var(--dsw-alias-label-tertiary,#8c959f);flex-wrap:wrap;gap:6px 12px;font-size:10px;line-height:14px;display:flex}.pa_7GW_metaItem{align-items:center;gap:5px;display:inline-flex}.pa_7GW_metaItem>span{color:color-mix(in srgb, var(--dsw-alias-label-accent,#0969da) 68%, var(--dsw-alias-label-tertiary,#8c959f));font-size:9px}.pa_7GW_pendingPill{color:#6e4b00;background:linear-gradient(110deg,#fff8c5,#ffefad);border:1px solid #d2992233;border-radius:99px;margin:-2px 0 11px;padding:4px 8px;font-size:10px;font-weight:650;display:inline-flex}.pa_7GW_cardFooter{border-top:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 50%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-2,#f6f8fa) 52%, transparent);justify-content:space-between;align-items:center;gap:8px;padding:9px 11px 10px 17px;display:flex}.pa_7GW_openTask{width:27px;height:27px;color:var(--dsw-alias-label-tertiary,#8c959f);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:9px;place-items:center;transition:background .14s,color .14s,transform .14s;display:grid}.pa_7GW_openTask:hover{background:var(--dsw-alias-bg-accent-subtle,#ddf4ff);color:var(--dsw-alias-label-accent,#0969da);transform:translate(2px)}.pa_7GW_statusControl{--status-color:#7c8aa0;border:1px solid color-mix(in srgb, var(--status-color) 20%, transparent);background:color-mix(in srgb, var(--status-color) 9%, transparent);min-width:0;color:color-mix(in srgb, var(--status-color) 80%, var(--dsw-alias-label-primary,#1f2328));border-radius:99px;align-items:center;gap:6px;padding:5px 8px;font-size:10px;font-weight:650;line-height:14px;display:inline-flex;position:relative}.pa_7GW_statusControl[data-lane=backlog]{--status-color:#7c8aa0}.pa_7GW_statusControl[data-lane=in_progress]{--status-color:#2f6feb}.pa_7GW_statusControl[data-lane=review]{--status-color:#d18b00}.pa_7GW_statusControl[data-lane=done]{--status-color:#2b9a66}.pa_7GW_statusControl:focus-within{outline:2px solid color-mix(in srgb, var(--status-color) 42%, transparent);outline-offset:2px}.pa_7GW_statusControlLocked{cursor:help}.pa_7GW_statusDot{background:var(--status-color);width:6px;height:6px;box-shadow:0 0 0 3px color-mix(in srgb, var(--status-color) 13%, transparent);border-radius:50%;flex:none}.pa_7GW_statusLabel{white-space:nowrap}.pa_7GW_statusChevron{opacity:.65;margin-left:1px;font-size:11px;transform:translateY(-1px)}.pa_7GW_statusControl select{opacity:0;cursor:pointer;border:0;width:100%;height:100%;position:absolute;inset:0}.pa_7GW_statusControl select:disabled{cursor:help}.pa_7GW_memoryComposer select,.pa_7GW_memoryComposer textarea,.pa_7GW_createPanel input,.pa_7GW_createPanel textarea,.pa_7GW_createPanel select{box-sizing:border-box;border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d0d7de) 82%, transparent);background:var(--dsw-alias-bg-layer-1,#fff);color:inherit;font:inherit;border-radius:10px;padding:9px 11px;font-size:12px;transition:border-color .14s,box-shadow .14s}.pa_7GW_memoryComposer select:focus,.pa_7GW_memoryComposer textarea:focus,.pa_7GW_createPanel input:focus,.pa_7GW_createPanel textarea:focus,.pa_7GW_createPanel select:focus{border-color:var(--dsw-alias-border-accent,#0969da);outline:none;box-shadow:0 0 0 3px #2f6feb1f}.pa_7GW_taskHeader{align-items:center}.pa_7GW_back{color:var(--dsw-alias-label-secondary,#656d76);cursor:pointer;font:inherit;background:0 0;border:0;border-radius:9px;align-self:flex-start;padding:7px 9px;font-size:11px;transition:background .14s,color .14s}.pa_7GW_back:hover{background:var(--dsw-alias-bg-layer-2,#f6f8fa);color:var(--dsw-alias-label-primary,#1f2328)}.pa_7GW_taskHeading{flex:1;min-width:0}.pa_7GW_taskHeading h2{margin:3px 0 7px}.pa_7GW_eyebrow{color:var(--dsw-alias-label-accent,#0969da);letter-spacing:.12em;text-transform:uppercase;font-size:9px;font-weight:720}.pa_7GW_brief{grid-template-columns:1fr 1fr;gap:14px;margin-bottom:26px;display:grid}.pa_7GW_brief>div{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 68%, transparent);background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2,#f6f8fa) 78%, transparent), #2f6feb08);border-radius:14px;min-height:86px;padding:16px 18px;box-shadow:inset 0 1px #ffffff8c}.pa_7GW_brief strong{text-transform:uppercase;letter-spacing:.04em;font-size:11px}.pa_7GW_brief p{white-space:pre-wrap;color:var(--dsw-alias-label-secondary,#656d76);margin:9px 0 0;font-size:12px;line-height:19px}.pa_7GW_sectionHeading{justify-content:space-between;align-items:flex-end;margin:26px 0 12px;display:flex}.pa_7GW_sectionHeading h3{letter-spacing:-.015em;margin:0;font-size:16px}.pa_7GW_sectionHeading p{color:var(--dsw-alias-label-secondary,#656d76);margin:4px 0 0;font-size:11px}.pa_7GW_sessionCounts{color:var(--dsw-alias-label-tertiary,#8c959f);align-items:center;gap:7px;font-size:10px;display:flex}.pa_7GW_sessionCounts span{background:color-mix(in srgb, var(--dsw-alias-bg-layer-3,#eaeef2) 76%, transparent);border-radius:99px;padding:3px 7px}.pa_7GW_sessionCard{width:100%;color:inherit;text-align:left;cursor:pointer;font:inherit;padding:13px 14px;transition:transform .16s,border-color .16s,box-shadow .16s}.pa_7GW_sessionCard:hover{border-color:color-mix(in srgb, var(--lane-color,#2f6feb) 42%, var(--dsw-alias-border-primary,#d8dee4));transform:translateY(-2px);box-shadow:0 10px 24px #1f232814}.pa_7GW_sessionTitle{text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:670;overflow:hidden}.pa_7GW_sessionStatus{background:color-mix(in srgb, var(--lane-color,#7c8aa0) 9%, transparent);color:color-mix(in srgb, var(--lane-color,#7c8aa0) 76%, var(--dsw-alias-label-primary,#1f2328));border-radius:99px;margin:7px 0 10px;padding:3px 7px;font-size:10px;font-weight:600;display:inline-flex}.pa_7GW_archiveSyncNotice{color:#6e4b00;background:linear-gradient(120deg,#fff8c5ad,#ffefa940);border:1px solid #d2992261;border-radius:12px;justify-content:space-between;align-items:center;gap:18px;margin:-2px 0 14px;padding:11px 13px;display:flex}.pa_7GW_archiveSyncNotice>div{flex-direction:column;gap:2px;display:flex}.pa_7GW_archiveSyncNotice strong{font-size:11px}.pa_7GW_archiveSyncNotice span{font-size:10px;line-height:15px}.pa_7GW_archivedSessionsSection{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 72%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-2,#f6f8fa) 72%, transparent);border-radius:15px;margin-top:18px;overflow:hidden}.pa_7GW_archivedSessionsHeader{border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 60%, transparent);justify-content:space-between;align-items:center;gap:16px;padding:13px 15px;display:flex}.pa_7GW_archivedSessionsHeader h4{margin:0;font-size:13px}.pa_7GW_archivedSessionsHeader p{color:var(--dsw-alias-label-secondary,#656d76);margin:3px 0 0;font-size:10px}.pa_7GW_archivedCount{min-width:20px;color:var(--dsw-alias-label-secondary,#656d76);text-align:center;background:#7f7f7f1a;border-radius:99px;padding:3px 7px;font-size:10px;font-weight:650}.pa_7GW_archivedSessionGrid{grid-template-columns:repeat(auto-fill,minmax(245px,1fr));gap:10px;padding:11px;display:grid}.pa_7GW_archivedSessionCard{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 68%, transparent);background:var(--dsw-alias-bg-layer-1,#fff);min-width:0;color:inherit;text-align:left;font:inherit;cursor:pointer;border-radius:12px;padding:13px 14px;transition:transform .15s,border-color .15s,box-shadow .15s;box-shadow:0 4px 14px #1f23280a}.pa_7GW_archivedSessionCard:hover{border-color:color-mix(in srgb, var(--dsw-alias-border-accent,#0969da) 55%, var(--dsw-alias-border-primary,#d8dee4));transform:translateY(-1px);box-shadow:0 8px 22px #1f232814}.pa_7GW_archivedSessionCard:focus-visible{outline:2px solid var(--dsw-alias-border-accent,#0969da);outline-offset:2px}.pa_7GW_archivedSessionCardSelected{border-color:var(--dsw-alias-border-accent,#0969da);background:color-mix(in srgb, var(--dsw-alias-bg-accent-subtle,#ddf4ff) 42%, var(--dsw-alias-bg-layer-1,#fff));box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-border-accent,#0969da) 13%, transparent), 0 8px 22px #1f232814}.pa_7GW_archivedSessionCardTop{justify-content:space-between;align-items:center;gap:10px;margin-bottom:9px;display:flex}.pa_7GW_archivedSessionCardTop .pa_7GW_sessionTitle{min-width:0}.pa_7GW_archivedBadge{background:var(--dsw-alias-bg-layer-3,#eaeef2);color:var(--dsw-alias-label-secondary,#656d76);border-radius:99px;flex:none;padding:3px 7px;font-size:9px;font-weight:650}.pa_7GW_sessionId{border-top:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 48%, transparent);min-width:0;color:var(--dsw-alias-label-tertiary,#8c959f);flex-direction:column;gap:3px;margin-top:10px;padding-top:9px;font-size:9px;display:flex}.pa_7GW_sessionId code{color:var(--dsw-alias-label-secondary,#656d76);text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9px;overflow:hidden}.pa_7GW_viewTranscript{color:var(--dsw-alias-label-accent,#0969da);align-items:center;margin-top:10px;font-size:10px;font-weight:650;display:inline-flex}.pa_7GW_transcriptViewer{border:1px solid color-mix(in srgb, var(--dsw-alias-border-accent,#0969da) 28%, var(--dsw-alias-border-primary,#d8dee4));background:var(--dsw-alias-bg-layer-1,#fff);border-radius:14px;margin:0 11px 11px;overflow:hidden;box-shadow:inset 0 1px #ffffff8c,0 8px 24px #1f23280f}.pa_7GW_transcriptHeader{border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 58%, transparent);background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-bg-accent-subtle,#ddf4ff) 38%, transparent), transparent 58%);justify-content:space-between;align-items:flex-start;gap:18px;padding:15px 17px;display:flex}.pa_7GW_transcriptHeader h5{margin:3px 0 4px;font-size:14px;line-height:20px}.pa_7GW_transcriptHeader p{max-width:700px;color:var(--dsw-alias-label-secondary,#656d76);margin:0;font-size:10px;line-height:15px}.pa_7GW_transcriptEyebrow{color:var(--dsw-alias-label-accent,#0969da);letter-spacing:.1em;text-transform:uppercase;font-size:9px;font-weight:720}.pa_7GW_transcriptClose{width:28px;height:28px;color:var(--dsw-alias-label-secondary,#656d76);cursor:pointer;font:inherit;background:0 0;border:0;border-radius:9px;flex:none;place-items:center;font-size:20px;line-height:1;display:grid}.pa_7GW_transcriptClose:hover{background:color-mix(in srgb, var(--dsw-alias-bg-layer-3,#eaeef2) 78%, transparent);color:var(--dsw-alias-label-primary,#1f2328)}.pa_7GW_transcriptError{color:#a40e26;background:#ffebeeb8;border:1px solid #cf222e3d;border-radius:9px;margin:12px 14px 0;padding:9px 11px;font-size:10px;line-height:15px}.pa_7GW_transcriptState{color:var(--dsw-alias-label-tertiary,#8c959f);text-align:center;padding:32px 16px;font-size:11px}.pa_7GW_transcriptBody{flex-direction:column;gap:10px;max-height:min(560px,58vh);padding:14px 16px 18px;display:flex;overflow:auto}.pa_7GW_transcriptBody>button:first-child{align-self:center}.pa_7GW_transcriptMessage{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 68%, transparent);border-radius:13px;max-width:min(78%,760px);padding:10px 12px;box-shadow:0 2px 8px #1f232808}.pa_7GW_transcriptMessage_user{background:color-mix(in srgb, var(--dsw-alias-bg-accent-subtle,#ddf4ff) 62%, var(--dsw-alias-bg-layer-1,#fff));border-bottom-right-radius:4px;align-self:flex-end}.pa_7GW_transcriptMessage_assistant{background:var(--dsw-alias-bg-layer-1,#fff);border-bottom-left-radius:4px;align-self:flex-start}.pa_7GW_transcriptMessageMeta{color:var(--dsw-alias-label-tertiary,#8c959f);flex-wrap:wrap;align-items:center;gap:5px 8px;font-size:9px;line-height:13px;display:flex}.pa_7GW_transcriptMessageMeta strong{color:var(--dsw-alias-label-primary,#1f2328);font-size:10px}.pa_7GW_transcriptMessageMeta time{margin-left:auto}.pa_7GW_transcriptMessage p{white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsw-alias-label-primary,#1f2328);margin:7px 0 0;font-size:12px;line-height:18px}.pa_7GW_transcriptAttachments{flex-wrap:wrap;gap:5px;margin-top:7px;display:flex}.pa_7GW_transcriptAttachments:empty{display:none}.pa_7GW_transcriptAttachments span{background:color-mix(in srgb, var(--dsw-alias-bg-layer-3,#eaeef2) 72%, transparent);color:var(--dsw-alias-label-secondary,#656d76);border-radius:99px;padding:3px 6px;font-size:9px;line-height:12px}.pa_7GW_memorySection{border-top:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 68%, transparent);max-width:1040px;margin-top:30px;padding:4px 0 20px}.pa_7GW_memoryComposer{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 62%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-layer-2,#f6f8fa) 62%, transparent);border-radius:14px;grid-template-columns:150px minmax(320px,720px) auto;align-items:end;gap:10px;max-width:980px;margin-bottom:14px;padding:12px;display:grid}.pa_7GW_memoryComposer select{height:38px}.pa_7GW_memoryComposer textarea{resize:vertical;min-height:50px;max-height:96px;line-height:17px}.pa_7GW_memoryList{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:980px;display:grid}.pa_7GW_memoryCard{padding:14px 15px}.pa_7GW_memoryCard p{white-space:pre-wrap;margin:9px 0 0;font-size:12px;line-height:18px}.pa_7GW_memoryMeta{color:var(--dsw-alias-label-tertiary,#8c959f);flex-wrap:wrap;align-items:center;gap:5px 8px;font-size:10px;display:flex}.pa_7GW_kindPill,.pa_7GW_verification{border-radius:99px;padding:3px 7px;font-weight:620}.pa_7GW_kindPill{background:var(--dsw-alias-bg-accent-subtle,#ddf4ff);color:var(--dsw-alias-label-accent,#0969da)}.pa_7GW_verification_unverified{color:#6e4b00;background:#fff8c5}.pa_7GW_verification_verified{color:#116329;background:#dafbe1}.pa_7GW_verification_superseded{background:var(--dsw-alias-bg-layer-3,#eaeef2);color:var(--dsw-alias-label-secondary,#656d76)}.pa_7GW_memorySuperseded{opacity:.66}.pa_7GW_memoryActions{justify-content:flex-end;gap:5px;margin-top:8px;display:flex}.pa_7GW_archiveGrid{grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;display:grid}.pa_7GW_archiveCard{border:1px solid color-mix(in srgb, var(--dsw-alias-border-primary,#d8dee4) 72%, transparent);background:var(--dsw-alias-bg-layer-1,#fff);min-width:0;color:inherit;text-align:left;font:inherit;cursor:pointer;border-radius:14px;padding:17px;transition:transform .16s,border-color .16s,box-shadow .16s;box-shadow:0 6px 20px #1f23280d}.pa_7GW_archiveCard:hover{border-color:var(--dsw-alias-border-accent,#0969da);transform:translateY(-2px);box-shadow:0 12px 28px #1f232817}.pa_7GW_archiveCard p{color:var(--dsw-alias-label-secondary,#656d76);margin:7px 0 14px;font-size:12px;line-height:18px}.pa_7GW_archiveEmpty{border:1px dashed var(--dsw-alias-border-primary,#d8dee4);color:var(--dsw-alias-label-tertiary,#8c959f);text-align:center;border-radius:12px;padding:54px 20px;font-size:13px}.pa_7GW_panelBackdrop{z-index:1000;backdrop-filter:blur(7px);background:#0f172a6b;justify-content:flex-end;display:flex;position:fixed;inset:0}.pa_7GW_createPanel{box-sizing:border-box;background:var(--dsw-alias-bg-layer-1,#fff);flex-direction:column;gap:15px;width:min(480px,92vw);height:100%;padding:28px;display:flex;overflow:auto;box-shadow:-16px 0 48px #0f172a33}.pa_7GW_createPanel header{justify-content:space-between;align-items:center;margin-bottom:4px;display:flex}.pa_7GW_createPanel h2{margin:0;font-size:20px}.pa_7GW_createPanel header button{color:inherit;cursor:pointer;background:0 0;border:0;font-size:24px}.pa_7GW_createPanel label{flex-direction:column;gap:6px;font-size:12px;font-weight:600;display:flex}.pa_7GW_createPanel textarea{resize:vertical;line-height:18px}.pa_7GW_createPanel footer{justify-content:flex-end;gap:8px;margin-top:auto;padding-top:16px;display:flex}.pa_7GW_deletePanel{box-sizing:border-box;background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid #fff6;border-radius:17px;align-self:center;width:min(470px,100vw - 32px);margin:auto;padding:24px;box-shadow:0 24px 70px #0f172a47}.pa_7GW_deletePanel header{justify-content:space-between;align-items:center;display:flex}.pa_7GW_deletePanel h2{margin:0;font-size:19px}.pa_7GW_deletePanel header button{color:inherit;cursor:pointer;background:0 0;border:0;font-size:24px}.pa_7GW_deleteCopy{color:var(--dsw-alias-label-secondary,#656d76);margin:18px 0 24px;font-size:13px;line-height:20px}.pa_7GW_deleteCopy p{margin:0 0 10px}.pa_7GW_deleteCopy .pa_7GW_keepSessions{background:var(--dsw-alias-bg-info-subtle,#ddf4ff);color:var(--dsw-alias-label-primary,#1f2328);border-radius:8px;padding:10px 12px}.pa_7GW_deletePanel footer{justify-content:flex-end;gap:8px;display:flex}@media (width<=1050px){.pa_7GW_dialog{width:100vw;height:100vh}.pa_7GW_shell{grid-template-columns:220px minmax(0,1fr)}.pa_7GW_surface{min-width:760px;padding-inline:18px}.pa_7GW_taskBoard,.pa_7GW_sessionBoard{grid-template-columns:repeat(4,minmax(165px,1fr));gap:10px}}";
		const tagId$2 = "dsh-task-notice-board/TaskBoardModal.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-task-notice-board";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var TaskBoardModal_module_css_default = {
			"sectionHeading": "pa_7GW_sectionHeading",
			"memoryComposer": "pa_7GW_memoryComposer",
			"archivedSessionsHeader": "pa_7GW_archivedSessionsHeader",
			"sessionCard": "pa_7GW_sessionCard",
			"archivedSessionCard": "pa_7GW_archivedSessionCard",
			"archiveEmpty": "pa_7GW_archiveEmpty",
			"taskHeading": "pa_7GW_taskHeading",
			"memorySection": "pa_7GW_memorySection",
			"statusControlLocked": "pa_7GW_statusControlLocked",
			"transcriptHeader": "pa_7GW_transcriptHeader",
			"sessionDot_archived": "pa_7GW_sessionDot_archived",
			"memoryMeta": "pa_7GW_memoryMeta",
			"back": "pa_7GW_back",
			"actions": "pa_7GW_actions",
			"brief": "pa_7GW_brief",
			"statusControl": "pa_7GW_statusControl",
			"memoryCard": "pa_7GW_memoryCard",
			"archivedSessionCardSelected": "pa_7GW_archivedSessionCardSelected",
			"sessionDot": "pa_7GW_sessionDot",
			"sessionCounts": "pa_7GW_sessionCounts",
			"cardTitle": "pa_7GW_cardTitle",
			"lane_review": "pa_7GW_lane_review",
			"taskHeader": "pa_7GW_taskHeader",
			"pendingPill": "pa_7GW_pendingPill",
			"transcriptMessageMeta": "pa_7GW_transcriptMessageMeta",
			"taskBoard": "pa_7GW_taskBoard",
			"verification_unverified": "pa_7GW_verification_unverified",
			"memorySuperseded": "pa_7GW_memorySuperseded",
			"sessionId": "pa_7GW_sessionId",
			"lane_backlog": "pa_7GW_lane_backlog",
			"sidebar": "pa_7GW_sidebar",
			"attentionBanner": "pa_7GW_attentionBanner",
			"navText": "pa_7GW_navText",
			"cardLane_review": "pa_7GW_cardLane_review",
			"archiveSyncNotice": "pa_7GW_archiveSyncNotice",
			"sessionBoard": "pa_7GW_sessionBoard",
			"cardLane_backlog": "pa_7GW_cardLane_backlog",
			"statusLabel": "pa_7GW_statusLabel",
			"sessionLane_running": "pa_7GW_sessionLane_running",
			"column": "pa_7GW_column",
			"archivedSessionGrid": "pa_7GW_archivedSessionGrid",
			"shell": "pa_7GW_shell",
			"archivedSessionCardTop": "pa_7GW_archivedSessionCardTop",
			"cardLane_in_progress": "pa_7GW_cardLane_in_progress",
			"openTask": "pa_7GW_openTask",
			"info": "pa_7GW_info",
			"keepSessions": "pa_7GW_keepSessions",
			"surface": "pa_7GW_surface",
			"sessionTreeRow": "pa_7GW_sessionTreeRow",
			"taskCardAttention": "pa_7GW_taskCardAttention",
			"taskTreeRow": "pa_7GW_taskTreeRow",
			"navItemActive": "pa_7GW_navItemActive",
			"columnHeader": "pa_7GW_columnHeader",
			"transcriptMessage_assistant": "pa_7GW_transcriptMessage_assistant",
			"deletePanel": "pa_7GW_deletePanel",
			"lane_done": "pa_7GW_lane_done",
			"transcriptEyebrow": "pa_7GW_transcriptEyebrow",
			"archiveCard": "pa_7GW_archiveCard",
			"sessionLane_ended": "pa_7GW_sessionLane_ended",
			"sessionLane_attention": "pa_7GW_sessionLane_attention",
			"viewTranscript": "pa_7GW_viewTranscript",
			"sessionDot_running": "pa_7GW_sessionDot_running",
			"verification": "pa_7GW_verification",
			"taskTreeGroup": "pa_7GW_taskTreeGroup",
			"statusDot": "pa_7GW_statusDot",
			"transcriptViewer": "pa_7GW_transcriptViewer",
			"count": "pa_7GW_count",
			"sessionLane_ready": "pa_7GW_sessionLane_ready",
			"panelBackdrop": "pa_7GW_panelBackdrop",
			"lane_in_progress": "pa_7GW_lane_in_progress",
			"statusChevron": "pa_7GW_statusChevron",
			"dialog": "pa_7GW_dialog",
			"eyebrow": "pa_7GW_eyebrow",
			"sessionStatus": "pa_7GW_sessionStatus",
			"archivedBadge": "pa_7GW_archivedBadge",
			"cardFooter": "pa_7GW_cardFooter",
			"navItem": "pa_7GW_navItem",
			"sessionDot_ready": "pa_7GW_sessionDot_ready",
			"cardLane_done": "pa_7GW_cardLane_done",
			"error": "pa_7GW_error",
			"transcriptBody": "pa_7GW_transcriptBody",
			"columnTitle": "pa_7GW_columnTitle",
			"laneDot": "pa_7GW_laneDot",
			"verification_verified": "pa_7GW_verification_verified",
			"topbar": "pa_7GW_topbar",
			"transcriptState": "pa_7GW_transcriptState",
			"sessionTreeRowArchived": "pa_7GW_sessionTreeRowArchived",
			"transcriptMessage_user": "pa_7GW_transcriptMessage_user",
			"sessionCardAttention": "pa_7GW_sessionCardAttention",
			"sessionTree": "pa_7GW_sessionTree",
			"sessionTitle": "pa_7GW_sessionTitle",
			"content": "pa_7GW_content",
			"transcriptAttachments": "pa_7GW_transcriptAttachments",
			"kindPill": "pa_7GW_kindPill",
			"cardMain": "pa_7GW_cardMain",
			"metaItem": "pa_7GW_metaItem",
			"archivedSessionsSection": "pa_7GW_archivedSessionsSection",
			"chevron": "pa_7GW_chevron",
			"columnCount": "pa_7GW_columnCount",
			"taskTree": "pa_7GW_taskTree",
			"navLabel": "pa_7GW_navLabel",
			"archivedMiniBadge": "pa_7GW_archivedMiniBadge",
			"sessionDot_ended": "pa_7GW_sessionDot_ended",
			"transcriptClose": "pa_7GW_transcriptClose",
			"memoryActions": "pa_7GW_memoryActions",
			"treeLabel": "pa_7GW_treeLabel",
			"treeGroup": "pa_7GW_treeGroup",
			"archiveGrid": "pa_7GW_archiveGrid",
			"memoryList": "pa_7GW_memoryList",
			"transcriptMessage": "pa_7GW_transcriptMessage",
			"main": "pa_7GW_main",
			"createPanel": "pa_7GW_createPanel",
			"archivedCount": "pa_7GW_archivedCount",
			"deleteCopy": "pa_7GW_deleteCopy",
			"workspaceList": "pa_7GW_workspaceList",
			"sessionDot_attention": "pa_7GW_sessionDot_attention",
			"taskCard": "pa_7GW_taskCard",
			"cardMeta": "pa_7GW_cardMeta",
			"columnBody": "pa_7GW_columnBody",
			"workspaceRow": "pa_7GW_workspaceRow",
			"transcriptError": "pa_7GW_transcriptError",
			"empty": "pa_7GW_empty",
			"verification_superseded": "pa_7GW_verification_superseded"
		};
		//#endregion
		//#region src/client/TaskBoardModal.tsx
		/** Full-screen Task/Session collaboration control center. */
		const EMPTY_STATE = {
			loading: true,
			error: null,
			tasks: [],
			assignments: []
		};
		const TASK_LANES = [
			"backlog",
			"in_progress",
			"review",
			"done"
		];
		const SESSION_LANES = [
			"ready",
			"running",
			"attention",
			"ended"
		];
		const MEMORY_KINDS = [
			"summary",
			"decision",
			"blocker",
			"handoff"
		];
		function errorMessage(cause) {
			return cause instanceof Error ? cause.message : String(cause);
		}
		function formatTimestamp(ms) {
			return new Date(ms).toLocaleString([], {
				dateStyle: "short",
				timeStyle: "short"
			});
		}
		function taskLane(task, sessions, archivedSessionIds) {
			if (task.status === "closed" || task.boardStatus === "done") return "done";
			if (sessions.some((session) => archivedSessionIds?.has(session.id) !== true && session.pendingInteraction !== void 0)) return "review";
			return task.boardStatus;
		}
		function sessionLane(session) {
			if (session.pendingInteraction !== void 0) return "attention";
			if (session.running) return "running";
			if (session.completed === true) return "ended";
			return "ready";
		}
		function pendingLabel(status, t) {
			if (status === "approval") return t("session.approval");
			if (status === "question") return t("session.question");
			if (status === "plan-review") return t("session.planReview");
			return t("session.idle");
		}
		function memoryKindLabel(kind, t) {
			return t(`memory.kind.${kind}`);
		}
		function verificationLabel(verification, t) {
			return t(`memory.${verification}`);
		}
		function TaskBoardModal({ open, entryRequest, onClose, t, remote, sessions, workspaces }) {
			const sessionState = (0, react.useSyncExternalStore)(sessions.list.subscribe, sessions.list.getSnapshot);
			const workspaceState = (0, react.useSyncExternalStore)(workspaces.list.subscribe, workspaces.list.getSnapshot);
			const [state, setState] = (0, react.useState)(EMPTY_STATE);
			const [workspaceFilter, setWorkspaceFilter] = (0, react.useState)("all");
			const [screen, setScreen] = (0, react.useState)("tasks");
			const [selectedTaskId, setSelectedTaskId] = (0, react.useState)(null);
			const [createOpen, setCreateOpen] = (0, react.useState)(false);
			const [archiveTarget, setArchiveTarget] = (0, react.useState)(null);
			const [deleteTarget, setDeleteTarget] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(false);
			const [workspaceInitialized, setWorkspaceInitialized] = (0, react.useState)(false);
			const appliedEntryRequest = (0, react.useRef)(0);
			const refresh = (0, react.useCallback)(async () => {
				setState((previous) => ({
					...previous,
					loading: true,
					error: null
				}));
				try {
					const [tasks, assignments] = await Promise.all([remote.list(), remote.listAssignments()]);
					const next = {
						loading: false,
						error: null,
						tasks,
						assignments
					};
					setState(next);
					return next;
				} catch (cause) {
					setState((previous) => ({
						...previous,
						loading: false,
						error: errorMessage(cause)
					}));
					return null;
				}
			}, [remote]);
			(0, react.useEffect)(() => {
				if (!open) {
					setScreen("tasks");
					setSelectedTaskId(null);
					setCreateOpen(false);
					setArchiveTarget(null);
					setDeleteTarget(null);
					setWorkspaceInitialized(false);
					return;
				}
				if (entryRequest === null) refresh();
			}, [
				entryRequest,
				open,
				refresh
			]);
			(0, react.useEffect)(() => {
				if (!open || entryRequest === null || appliedEntryRequest.current === entryRequest.revision) return;
				let current = true;
				const request = entryRequest;
				setSelectedTaskId(request.taskId);
				setScreen("task");
				refresh().then((next) => {
					if (!current || next === null) return;
					const target = next.tasks.find((task) => task.id === request.taskId);
					appliedEntryRequest.current = request.revision;
					if (target === void 0) {
						setSelectedTaskId(null);
						setScreen("tasks");
						return;
					}
					setWorkspaceFilter(target.archived ? "archived" : target.workspaceId ?? "legacy");
					setWorkspaceInitialized(true);
				});
				return () => {
					current = false;
				};
			}, [
				entryRequest,
				open,
				refresh
			]);
			(0, react.useEffect)(() => {
				if (!open || workspaceInitialized || entryRequest !== null) return;
				const current = sessionState.current;
				const preferred = (current === void 0 ? void 0 : workspaceState.items.find((workspace) => workspace.sessionIds.includes(current)))?.workspaceId ?? workspaceState.recentWorkspaceId;
				if (preferred !== void 0) setWorkspaceFilter(preferred);
				setWorkspaceInitialized(true);
			}, [
				entryRequest,
				open,
				sessionState.current,
				workspaceInitialized,
				workspaceState.items,
				workspaceState.recentWorkspaceId
			]);
			const selectedTask = (0, react.useMemo)(() => selectedTaskId === null ? void 0 : state.tasks.find((task) => task.id === selectedTaskId), [selectedTaskId, state.tasks]);
			const assignmentsByTask = (0, react.useMemo)(() => {
				const map = /* @__PURE__ */ new Map();
				for (const assignment of state.assignments) {
					const list = map.get(assignment.taskId) ?? [];
					list.push(assignment);
					map.set(assignment.taskId, list);
				}
				return map;
			}, [state.assignments]);
			const archivedSessionIds = (0, react.useMemo)(() => new Set(workspaceState.archivedSessionIds), [workspaceState.archivedSessionIds]);
			const sessionFor = (0, react.useCallback)((assignment) => {
				return sessionState.byId[assignment.sessionId];
			}, [sessionState.byId]);
			const taskSessions = (0, react.useCallback)((taskId) => {
				return (assignmentsByTask.get(taskId) ?? []).map(sessionFor).filter((session) => session !== void 0);
			}, [assignmentsByTask, sessionFor]);
			const visibleTasks = (0, react.useMemo)(() => state.tasks.filter((task) => {
				if (workspaceFilter === "archived") return task.archived;
				if (task.archived) return false;
				if (workspaceFilter === "all") return true;
				if (workspaceFilter === "legacy") return task.workspaceId === void 0;
				return task.workspaceId === workspaceFilter;
			}), [state.tasks, workspaceFilter]);
			const attentionCount = (0, react.useMemo)(() => state.assignments.reduce((count, assignment) => {
				if (archivedSessionIds.has(assignment.sessionId)) return count;
				return sessionFor(assignment)?.pendingInteraction === void 0 ? count : count + 1;
			}, 0), [
				archivedSessionIds,
				sessionFor,
				state.assignments
			]);
			const chooseTask = (0, react.useCallback)((task) => {
				setSelectedTaskId(task.id);
				setScreen("task");
			}, []);
			const mutateTask = (0, react.useCallback)(async (task, boardStatus) => {
				try {
					setBusy(true);
					await remote.update(task.id, task.revision, { boardStatus });
					await refresh();
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
				} finally {
					setBusy(false);
				}
			}, [refresh, remote]);
			const archiveLinkedSessions = (0, react.useCallback)(async (taskId) => {
				const alreadyArchived = new Set(workspaceState.archivedSessionIds);
				const pendingIds = (assignmentsByTask.get(taskId) ?? []).map((assignment) => assignment.sessionId).filter((sessionId) => !alreadyArchived.has(sessionId));
				let failed = 0;
				for (const sessionId of pendingIds) try {
					await workspaces.archiveSession(sessionId);
				} catch {
					failed += 1;
				}
				return failed;
			}, [
				assignmentsByTask,
				workspaces,
				workspaceState.archivedSessionIds
			]);
			const setTaskArchived = (0, react.useCallback)(async (task, archived) => {
				try {
					setBusy(true);
					if (archived) {
						const updated = await remote.update(task.id, task.revision, { archived: true });
						setState((previous) => ({
							...previous,
							tasks: previous.tasks.map((item) => item.id === updated.id ? updated : item),
							error: null
						}));
						setArchiveTarget(null);
						setSelectedTaskId(null);
						setScreen("tasks");
						setWorkspaceFilter("archived");
						const failed = await archiveLinkedSessions(task.id);
						await refresh();
						if (failed > 0) setState((previous) => ({
							...previous,
							error: interpolate(t("archive.partialFailure"), { failed })
						}));
						return true;
					}
					await remote.update(task.id, task.revision, { archived: false });
					setWorkspaceFilter(task.workspaceId ?? "legacy");
					await refresh();
					return true;
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
					return false;
				} finally {
					setBusy(false);
				}
			}, [
				archiveLinkedSessions,
				refresh,
				remote,
				t
			]);
			const retryArchiveSessions = (0, react.useCallback)(async (task) => {
				try {
					setBusy(true);
					const failed = await archiveLinkedSessions(task.id);
					if (failed > 0) setState((previous) => ({
						...previous,
						error: interpolate(t("archive.partialFailure"), { failed })
					}));
					else setState((previous) => ({
						...previous,
						error: null
					}));
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
				} finally {
					setBusy(false);
				}
			}, [archiveLinkedSessions, t]);
			const deleteTask = (0, react.useCallback)(async (task) => {
				try {
					setBusy(true);
					await remote.remove(task.id, task.revision);
					invalidateTaskOwnership();
					setDeleteTarget(null);
					setSelectedTaskId(null);
					setScreen("tasks");
					await refresh();
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
				} finally {
					setBusy(false);
				}
			}, [refresh, remote]);
			const openSession = (0, react.useCallback)((id) => {
				sessions.open(id);
				onClose();
			}, [onClose, sessions]);
			const createSession = (0, react.useCallback)(async (task) => {
				if (task.workspaceId === void 0 || busy) return;
				try {
					setBusy(true);
					const id = await sessions.create({ workspaceId: task.workspaceId });
					await remote.assignSession(id, task.id);
					invalidateTaskOwnership();
					await refresh();
					sessions.open(id);
					onClose();
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
				} finally {
					setBusy(false);
				}
			}, [
				busy,
				onClose,
				refresh,
				remote,
				sessions
			]);
			const linkCurrentSession = (0, react.useCallback)(async (task) => {
				const current = sessionState.current;
				if (current === void 0 || busy) return;
				try {
					setBusy(true);
					await remote.assignSession(current, task.id);
					invalidateTaskOwnership();
					await refresh();
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
				} finally {
					setBusy(false);
				}
			}, [
				busy,
				refresh,
				remote,
				sessionState.current
			]);
			const markMemory = (0, react.useCallback)(async (task, entry, verification) => {
				try {
					setBusy(true);
					await remote.setMemoryVerification(task.id, entry.id, task.revision, verification);
					await refresh();
				} catch (cause) {
					setState((previous) => ({
						...previous,
						error: errorMessage(cause)
					}));
				} finally {
					setBusy(false);
				}
			}, [refresh, remote]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open,
				onClose,
				title: t("modal.title"),
				closeLabel: t("modal.close"),
				className: clsx(TaskBoardModal_module_css_default.dialog),
				contentClassName: clsx(TaskBoardModal_module_css_default.content),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: clsx(TaskBoardModal_module_css_default.shell),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ControlSidebar, {
							t,
							tasks: state.tasks,
							workspaces: workspaceState.items,
							sessionsByTask: new Map([...assignmentsByTask.keys()].map((taskId) => [taskId, taskSessions(taskId)])),
							archivedSessionIds,
							selected: workspaceFilter,
							selectedTaskId,
							attentionCount,
							onSelect: (next) => {
								setWorkspaceFilter(next);
								setScreen("tasks");
								setSelectedTaskId(null);
							},
							onSelectTask: chooseTask,
							onOpenSession: openSession
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("main", {
							className: clsx(TaskBoardModal_module_css_default.main),
							children: [state.error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: clsx(TaskBoardModal_module_css_default.error),
								children: state.error
							}), screen === "tasks" || selectedTask === void 0 ? workspaceFilter === "archived" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArchivedTasks, {
								t,
								tasks: visibleTasks,
								loading: state.loading,
								taskSessions,
								onChoose: chooseTask,
								onRefresh: refresh
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskBoard, {
								t,
								tasks: visibleTasks,
								loading: state.loading,
								taskSessions,
								archivedSessionIds,
								onChoose: chooseTask,
								onMove: mutateTask,
								onRefresh: refresh,
								onCreate: () => setCreateOpen(true),
								canCreate: workspaceState.items.length > 0
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskWorkspace, {
								t,
								task: selectedTask,
								sessions: taskSessions(selectedTask.id),
								archivedSessionIds,
								busy,
								onBack: () => setScreen("tasks"),
								onOpenSession: openSession,
								onCreateSession: () => {
									createSession(selectedTask);
								},
								canLinkCurrent: (() => {
									const current = sessionState.current;
									if (current === void 0 || state.assignments.some((item) => item.sessionId === current)) return false;
									if (sessionState.byId[current]?.blank !== true || selectedTask.workspaceId === void 0) return false;
									return workspaceState.items.find((item) => item.workspaceId === selectedTask.workspaceId)?.sessionIds.includes(current) === true;
								})(),
								onLinkCurrent: () => {
									linkCurrentSession(selectedTask);
								},
								onMove: (status) => {
									mutateTask(selectedTask, status);
								},
								onArchive: () => setArchiveTarget(selectedTask),
								onRestore: () => {
									setTaskArchived(selectedTask, false);
								},
								onRetryArchiveSessions: () => {
									retryArchiveSessions(selectedTask);
								},
								onReadTranscript: (sessionId, beforeSeq) => remote.readSessionTranscript(selectedTask.id, sessionId, beforeSeq),
								onDelete: () => setDeleteTarget(selectedTask),
								onAddMemory: async (kind, text) => {
									try {
										setBusy(true);
										await remote.addMemory(selectedTask.id, selectedTask.revision, {
											kind,
											text
										});
										await refresh();
										return true;
									} catch (cause) {
										setState((previous) => ({
											...previous,
											error: errorMessage(cause)
										}));
										return false;
									} finally {
										setBusy(false);
									}
								},
								onMarkMemory: (entry, verification) => {
									markMemory(selectedTask, entry, verification);
								}
							})]
						})]
					}),
					createOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreateTaskPanel, {
						t,
						workspaces: workspaceState.items,
						preferredWorkspace: workspaceFilter === "all" || workspaceFilter === "archived" || workspaceFilter === "legacy" ? void 0 : workspaceFilter,
						remote,
						onCancel: () => setCreateOpen(false),
						onCreated: async (task) => {
							setCreateOpen(false);
							setWorkspaceFilter(task.workspaceId ?? "legacy");
							await refresh();
							chooseTask(task);
						},
						onError: (message) => setState((previous) => ({
							...previous,
							error: message
						}))
					}),
					deleteTarget !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DeleteTaskPanel, {
						t,
						task: deleteTarget,
						sessionCount: assignmentsByTask.get(deleteTarget.id)?.length ?? 0,
						busy,
						onCancel: () => setDeleteTarget(null),
						onConfirm: () => {
							deleteTask(deleteTarget);
						}
					}),
					archiveTarget !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArchiveTaskPanel, {
						t,
						task: archiveTarget,
						sessionCount: assignmentsByTask.get(archiveTarget.id)?.length ?? 0,
						busy,
						onCancel: () => setArchiveTarget(null),
						onConfirm: () => {
							setTaskArchived(archiveTarget, true).then((success) => {
								if (success) setArchiveTarget(null);
							});
						}
					})
				]
			});
		}
		function ControlSidebar({ t, tasks, workspaces, sessionsByTask, archivedSessionIds, selected, selectedTaskId, attentionCount, onSelect, onSelectTask, onOpenSession }) {
			const [expandedWorkspace, setExpandedWorkspace] = (0, react.useState)(null);
			const [expandedTask, setExpandedTask] = (0, react.useState)(null);
			const activeTasks = tasks.filter((task) => !task.archived);
			const archivedCount = tasks.length - activeTasks.length;
			(0, react.useEffect)(() => {
				if (selectedTaskId === null) return;
				const task = tasks.find((item) => item.id === selectedTaskId);
				if (task === void 0) return;
				setExpandedWorkspace(task.workspaceId ?? "legacy");
				setExpandedTask(task.id);
			}, [selectedTaskId, tasks]);
			const renderWorkspace = (id, title, path, workspaceTasks) => {
				const expanded = expandedWorkspace === id || selected === id;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: clsx(TaskBoardModal_module_css_default.treeGroup),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						className: clsx(TaskBoardModal_module_css_default.navItem, TaskBoardModal_module_css_default.workspaceRow, selected === id && selectedTaskId === null && TaskBoardModal_module_css_default.navItemActive),
						onClick: () => {
							setExpandedWorkspace(expanded ? null : id);
							onSelect(id);
						},
						title: path,
						"aria-expanded": expanded,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: clsx(TaskBoardModal_module_css_default.treeLabel),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: clsx(TaskBoardModal_module_css_default.chevron),
								children: expanded ? "▾" : "▸"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: clsx(TaskBoardModal_module_css_default.navText),
								children: title
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: clsx(TaskBoardModal_module_css_default.count),
							children: workspaceTasks.length
						})]
					}), expanded && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.taskTree),
						children: workspaceTasks.map((task) => {
							const taskSessionItems = sessionsByTask.get(task.id) ?? [];
							const taskExpanded = expandedTask === task.id || selectedTaskId === task.id;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.taskTreeGroup),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									className: clsx(TaskBoardModal_module_css_default.navItem, TaskBoardModal_module_css_default.taskTreeRow, selectedTaskId === task.id && TaskBoardModal_module_css_default.navItemActive),
									onClick: () => {
										setExpandedTask(taskExpanded ? null : task.id);
										onSelectTask(task);
									},
									"aria-expanded": taskExpanded,
									title: task.objective,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: clsx(TaskBoardModal_module_css_default.treeLabel),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: clsx(TaskBoardModal_module_css_default.chevron),
											children: taskExpanded ? "▾" : "▸"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: clsx(TaskBoardModal_module_css_default.navText),
											children: task.title
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: clsx(TaskBoardModal_module_css_default.count),
										children: taskSessionItems.length
									})]
								}), taskExpanded && taskSessionItems.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: clsx(TaskBoardModal_module_css_default.sessionTree),
									children: taskSessionItems.map((session) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										className: clsx(TaskBoardModal_module_css_default.sessionTreeRow, archivedSessionIds.has(session.id) && TaskBoardModal_module_css_default.sessionTreeRowArchived),
										onClick: () => {
											if (!archivedSessionIds.has(session.id)) onOpenSession(session.id);
										},
										"aria-disabled": archivedSessionIds.has(session.id),
										title: archivedSessionIds.has(session.id) ? t("session.archivedHint") : pendingLabel(session.pendingInteraction, t),
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: clsx(TaskBoardModal_module_css_default.sessionDot, archivedSessionIds.has(session.id) ? TaskBoardModal_module_css_default.sessionDot_archived : TaskBoardModal_module_css_default[`sessionDot_${sessionLane(session)}`]) }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: clsx(TaskBoardModal_module_css_default.navText),
												children: session.displayTitle
											}),
											archivedSessionIds.has(session.id) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: clsx(TaskBoardModal_module_css_default.archivedMiniBadge),
												children: t("session.archived")
											})
										]
									}, session.id))
								})]
							}, task.id);
						})
					})]
				}, id);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
				className: clsx(TaskBoardModal_module_css_default.sidebar),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.navLabel),
						children: t("nav.overview")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						className: clsx(TaskBoardModal_module_css_default.navItem, selected === "all" && TaskBoardModal_module_css_default.navItemActive),
						onClick: () => onSelect("all"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("nav.allTasks") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: clsx(TaskBoardModal_module_css_default.count),
							children: activeTasks.length
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						className: clsx(TaskBoardModal_module_css_default.navItem, selected === "archived" && TaskBoardModal_module_css_default.navItemActive),
						onClick: () => onSelect("archived"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("nav.archived") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: clsx(TaskBoardModal_module_css_default.count),
							children: archivedCount
						})]
					}),
					attentionCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.attentionBanner),
						children: interpolate(t("notice.pending"), { count: attentionCount })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.navLabel),
						children: t("nav.workspaces")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: clsx(TaskBoardModal_module_css_default.workspaceList),
						children: [workspaces.map((workspace) => {
							const workspaceTasks = activeTasks.filter((task) => task.workspaceId === workspace.workspaceId);
							return renderWorkspace(workspace.workspaceId, workspace.title, workspace.path, workspaceTasks);
						}), activeTasks.some((task) => task.workspaceId === void 0) && renderWorkspace("legacy", t("nav.legacy"), void 0, activeTasks.filter((task) => task.workspaceId === void 0))]
					})
				]
			});
		}
		function TaskBoard({ t, tasks, loading, taskSessions, archivedSessionIds, onChoose, onMove, onRefresh, onCreate, canCreate }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: clsx(TaskBoardModal_module_css_default.surface),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: clsx(TaskBoardModal_module_css_default.topbar),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("header.taskBoard") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("header.taskBoardHint") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: clsx(TaskBoardModal_module_css_default.actions),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "ghost",
								onClick: () => {
									onRefresh();
								},
								disabled: loading,
								children: t("button.refresh")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								onClick: onCreate,
								disabled: !canCreate,
								children: t("button.newTask")
							})]
						})]
					}),
					!canCreate && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.info),
						children: t("notice.noWorkspace")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.taskBoard),
						children: TASK_LANES.map((lane) => {
							const laneTasks = tasks.filter((task) => {
								return taskLane(task, taskSessions(task.id), archivedSessionIds) === lane;
							});
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: clsx(TaskBoardModal_module_css_default.column, TaskBoardModal_module_css_default.taskColumn, TaskBoardModal_module_css_default[`lane_${lane}`]),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: clsx(TaskBoardModal_module_css_default.columnHeader),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: clsx(TaskBoardModal_module_css_default.columnTitle),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: clsx(TaskBoardModal_module_css_default.laneDot) }), t(`board.${lane}`)]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: clsx(TaskBoardModal_module_css_default.columnCount),
										children: laneTasks.length
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: clsx(TaskBoardModal_module_css_default.columnBody),
									children: [laneTasks.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: clsx(TaskBoardModal_module_css_default.empty),
										children: t("board.empty")
									}), laneTasks.map((task) => {
										const sessions = taskSessions(task.id);
										const pending = sessions.filter((session) => !archivedSessionIds.has(session.id) && session.pendingInteraction !== void 0).length;
										const effectiveLane = taskLane(task, sessions, archivedSessionIds);
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
											className: clsx(TaskBoardModal_module_css_default.taskCard, TaskBoardModal_module_css_default[`cardLane_${effectiveLane}`], pending > 0 && TaskBoardModal_module_css_default.taskCardAttention),
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												className: clsx(TaskBoardModal_module_css_default.cardMain),
												onClick: () => onChoose(task),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: clsx(TaskBoardModal_module_css_default.cardTitle),
														children: task.title
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: task.objective }),
													pending > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: clsx(TaskBoardModal_module_css_default.pendingPill),
														children: interpolate(t("notice.pending"), { count: pending })
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: clsx(TaskBoardModal_module_css_default.cardMeta),
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: clsx(TaskBoardModal_module_css_default.metaItem),
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																"aria-hidden": "true",
																children: "◉"
															}), interpolate(t("task.sessions"), { count: sessions.length })]
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: clsx(TaskBoardModal_module_css_default.metaItem),
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																"aria-hidden": "true",
																children: "✦"
															}), interpolate(t("task.memories"), { count: task.entries.length })]
														})]
													})
												]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: clsx(TaskBoardModal_module_css_default.cardFooter),
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskStatusControl, {
													t,
													value: effectiveLane,
													disabled: pending > 0,
													onChange: (status) => {
														onMove(task, status);
													}
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													className: clsx(TaskBoardModal_module_css_default.openTask),
													onClick: () => onChoose(task),
													"aria-label": `${task.title} · ${t("button.openTask")}`,
													children: "→"
												})]
											})]
										}, task.id);
									})]
								})]
							}, lane);
						})
					})
				]
			});
		}
		function ArchivedTasks({ t, tasks, loading, taskSessions, onChoose, onRefresh }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: clsx(TaskBoardModal_module_css_default.surface),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
					className: clsx(TaskBoardModal_module_css_default.topbar),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("header.archivedTasks") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("header.archivedTasksHint") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "ghost",
						onClick: () => {
							onRefresh();
						},
						disabled: loading,
						children: t("button.refresh")
					})]
				}), tasks.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: clsx(TaskBoardModal_module_css_default.archiveEmpty),
					children: t("archive.empty")
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: clsx(TaskBoardModal_module_css_default.archiveGrid),
					children: tasks.map((task) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						className: clsx(TaskBoardModal_module_css_default.archiveCard),
						onClick: () => onChoose(task),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: clsx(TaskBoardModal_module_css_default.cardTitle),
								children: task.title
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: task.objective }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.cardMeta),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("task.sessions"), { count: taskSessions(task.id).length }) }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("task.memories"), { count: task.entries.length }) }),
									task.archivedAt !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("task.archivedAt"), { when: formatTimestamp(task.archivedAt) }) })
								]
							})
						]
					}, task.id))
				})]
			});
		}
		function TaskWorkspace({ t, task, sessions, archivedSessionIds, busy, onBack, onOpenSession, onCreateSession, canLinkCurrent, onLinkCurrent, onMove, onArchive, onRestore, onRetryArchiveSessions, onReadTranscript, onDelete, onAddMemory, onMarkMemory }) {
			const [memoryKind, setMemoryKind] = (0, react.useState)("summary");
			const [memoryText, setMemoryText] = (0, react.useState)("");
			const [transcriptSessionId, setTranscriptSessionId] = (0, react.useState)(null);
			const [transcriptPage, setTranscriptPage] = (0, react.useState)(null);
			const [transcriptLoading, setTranscriptLoading] = (0, react.useState)(false);
			const [transcriptError, setTranscriptError] = (0, react.useState)(null);
			const transcriptRequest = (0, react.useRef)(0);
			const activeSessions = sessions.filter((session) => !archivedSessionIds.has(session.id));
			const archivedSessions = sessions.filter((session) => archivedSessionIds.has(session.id));
			const transcriptSession = transcriptSessionId === null ? void 0 : archivedSessions.find((session) => session.id === transcriptSessionId);
			(0, react.useEffect)(() => {
				transcriptRequest.current += 1;
				setTranscriptSessionId(null);
				setTranscriptPage(null);
				setTranscriptError(null);
				setTranscriptLoading(false);
			}, [task.id]);
			const loadTranscript = async (session, beforeSeq) => {
				const request = ++transcriptRequest.current;
				setTranscriptSessionId(session.id);
				setTranscriptLoading(true);
				setTranscriptError(null);
				if (beforeSeq === void 0) setTranscriptPage(null);
				try {
					const page = await onReadTranscript(session.id, beforeSeq);
					if (request !== transcriptRequest.current) return;
					setTranscriptPage((previous) => beforeSeq === void 0 || previous === null ? page : {
						...page,
						items: [...page.items, ...previous.items]
					});
				} catch (cause) {
					if (request !== transcriptRequest.current) return;
					setTranscriptError(errorMessage(cause));
				} finally {
					if (request === transcriptRequest.current) setTranscriptLoading(false);
				}
			};
			const closeTranscript = () => {
				transcriptRequest.current += 1;
				setTranscriptSessionId(null);
				setTranscriptPage(null);
				setTranscriptError(null);
				setTranscriptLoading(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: clsx(TaskBoardModal_module_css_default.surface),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: clsx(TaskBoardModal_module_css_default.taskHeader),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								className: clsx(TaskBoardModal_module_css_default.back),
								onClick: onBack,
								children: ["← ", t("button.back")]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.taskHeading),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: clsx(TaskBoardModal_module_css_default.eyebrow),
										children: t("task.detailLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: task.title }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: clsx(TaskBoardModal_module_css_default.cardMeta),
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("task.sessions"), { count: sessions.length }) }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("task.memories"), { count: task.entries.length }) }),
											task.owner !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("task.owner"), { owner: task.owner }) })
										]
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.actions),
								children: [
									!task.archived && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskStatusControl, {
											t,
											value: taskLane(task, activeSessions),
											disabled: activeSessions.some((session) => session.pendingInteraction !== void 0),
											onChange: onMove
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "primary",
											onClick: onCreateSession,
											disabled: busy || task.workspaceId === void 0 || task.status === "closed",
											children: t("button.newSession")
										}),
										canLinkCurrent && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "ghost",
											onClick: onLinkCurrent,
											disabled: busy,
											children: t("button.linkCurrent")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "ghost",
											onClick: onArchive,
											disabled: busy,
											children: t("button.archiveTask")
										})
									] }),
									task.archived && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "primary",
										onClick: onRestore,
										disabled: busy,
										children: t("button.restoreTask")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "ghost",
										onClick: onDelete,
										disabled: busy,
										children: t("button.deleteTask")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: clsx(TaskBoardModal_module_css_default.brief),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("task.objective") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: task.objective })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("task.acceptance") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: task.acceptanceCriteria || "—" })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: clsx(TaskBoardModal_module_css_default.sectionHeading),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("header.sessionBoard") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: clsx(TaskBoardModal_module_css_default.sessionCounts),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("session.activeCount"), { count: activeSessions.length }) }), archivedSessions.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("session.archivedCount"), { count: archivedSessions.length }) })]
						})]
					}),
					task.archived && activeSessions.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: clsx(TaskBoardModal_module_css_default.archiveSyncNotice),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("archive.syncPendingTitle") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("archive.syncPending"), { count: activeSessions.length }) })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "ghost",
							size: "sm",
							onClick: onRetryArchiveSessions,
							disabled: busy,
							children: t("archive.retry")
						})]
					}),
					(!task.archived || activeSessions.length > 0) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: clsx(TaskBoardModal_module_css_default.sessionBoard),
						children: SESSION_LANES.map((lane) => {
							const laneSessions = activeSessions.filter((session) => sessionLane(session) === lane);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: clsx(TaskBoardModal_module_css_default.column, TaskBoardModal_module_css_default.sessionColumn, TaskBoardModal_module_css_default[`sessionLane_${lane}`]),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: clsx(TaskBoardModal_module_css_default.columnHeader),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: clsx(TaskBoardModal_module_css_default.columnTitle),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: clsx(TaskBoardModal_module_css_default.laneDot) }), t(`session.${lane}`)]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: clsx(TaskBoardModal_module_css_default.columnCount),
										children: laneSessions.length
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: clsx(TaskBoardModal_module_css_default.columnBody),
									children: [laneSessions.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: clsx(TaskBoardModal_module_css_default.empty),
										children: t("session.empty")
									}), laneSessions.map((session) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										className: clsx(TaskBoardModal_module_css_default.sessionCard, session.pendingInteraction !== void 0 && TaskBoardModal_module_css_default.sessionCardAttention),
										onClick: () => onOpenSession(session.id),
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: clsx(TaskBoardModal_module_css_default.sessionTitle),
												children: session.displayTitle
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: clsx(TaskBoardModal_module_css_default.sessionStatus),
												children: pendingLabel(session.pendingInteraction, t)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: clsx(TaskBoardModal_module_css_default.cardMeta),
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: session.agentPreset ?? "Agent" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTimestamp(session.updatedAt) })]
											})
										]
									}, session.id))]
								})]
							}, lane);
						})
					}),
					archivedSessions.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: clsx(TaskBoardModal_module_css_default.archivedSessionsSection),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.archivedSessionsHeader),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: t("session.archivedGroup") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("session.archivedGroupHint") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: clsx(TaskBoardModal_module_css_default.archivedCount),
									children: archivedSessions.length
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: clsx(TaskBoardModal_module_css_default.archivedSessionGrid),
								children: archivedSessions.map((session) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: clsx(TaskBoardModal_module_css_default.archivedSessionCard, transcriptSessionId === session.id && TaskBoardModal_module_css_default.archivedSessionCardSelected),
									"aria-expanded": transcriptSessionId === session.id,
									onClick: () => {
										loadTranscript(session);
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: clsx(TaskBoardModal_module_css_default.archivedSessionCardTop),
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: clsx(TaskBoardModal_module_css_default.sessionTitle),
												children: session.displayTitle
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: clsx(TaskBoardModal_module_css_default.archivedBadge),
												children: t("session.archived")
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: clsx(TaskBoardModal_module_css_default.cardMeta),
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: session.agentPreset ?? "Agent" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTimestamp(session.updatedAt) })]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: clsx(TaskBoardModal_module_css_default.sessionId),
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("session.idLabel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
												title: session.id,
												children: session.id
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: clsx(TaskBoardModal_module_css_default.viewTranscript),
											children: [t("session.viewTranscript"), " →"]
										})
									]
								}, session.id))
							}),
							transcriptSession !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: clsx(TaskBoardModal_module_css_default.transcriptViewer),
								"aria-label": t("transcript.title"),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
										className: clsx(TaskBoardModal_module_css_default.transcriptHeader),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: clsx(TaskBoardModal_module_css_default.transcriptEyebrow),
												children: t("transcript.title")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h5", { children: transcriptSession.displayTitle }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("transcript.hint") })
										] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: clsx(TaskBoardModal_module_css_default.transcriptClose),
											onClick: closeTranscript,
											"aria-label": t("transcript.close"),
											children: "×"
										})]
									}),
									transcriptError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: clsx(TaskBoardModal_module_css_default.transcriptError),
										children: transcriptError
									}),
									transcriptLoading && transcriptPage === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: clsx(TaskBoardModal_module_css_default.transcriptState),
										children: t("transcript.loading")
									}),
									transcriptPage !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: clsx(TaskBoardModal_module_css_default.transcriptBody),
										children: [
											transcriptPage.hasMore && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
												variant: "ghost",
												size: "sm",
												disabled: transcriptLoading || transcriptPage.nextBeforeSeq === void 0,
												onClick: () => {
													if (transcriptPage.nextBeforeSeq !== void 0) loadTranscript(transcriptSession, transcriptPage.nextBeforeSeq);
												},
												children: transcriptLoading ? t("transcript.loading") : t("transcript.loadOlder")
											}),
											transcriptPage.items.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: clsx(TaskBoardModal_module_css_default.transcriptState),
												children: t("transcript.empty")
											}),
											transcriptPage.items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
												className: clsx(TaskBoardModal_module_css_default.transcriptMessage, TaskBoardModal_module_css_default[`transcriptMessage_${item.role}`]),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: clsx(TaskBoardModal_module_css_default.transcriptMessageMeta),
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: item.role === "user" ? t("transcript.user") : t("transcript.assistant") }),
															item.role === "assistant" && item.model !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.model }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("time", { children: formatTimestamp(item.time) })
														]
													}),
													item.text !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: item.text }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: clsx(TaskBoardModal_module_css_default.transcriptAttachments),
														children: [
															item.imageCount > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("transcript.images"), { count: item.imageCount }) }),
															item.toolNames.map((name, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: interpolate(t("transcript.tool"), { name }) }, `${name}-${index}`)),
															item.textTruncated && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("transcript.truncated") })
														]
													})
												]
											}, item.seq))
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: clsx(TaskBoardModal_module_css_default.memorySection),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: clsx(TaskBoardModal_module_css_default.sectionHeading),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("memory.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("memory.hint") })] })
							}),
							!task.archived && task.status !== "closed" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.memoryComposer),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										value: memoryKind,
										onChange: (event) => setMemoryKind(event.target.value),
										children: MEMORY_KINDS.map((kind) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: kind,
											children: memoryKindLabel(kind, t)
										}, kind))
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
										value: memoryText,
										onChange: (event) => setMemoryText(event.target.value),
										placeholder: t("form.memoryPlaceholder"),
										rows: 2
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
										variant: "primary",
										disabled: busy || memoryText.trim().length === 0,
										onClick: () => {
											const text = memoryText.trim();
											if (text === "") return;
											onAddMemory(memoryKind, text).then((saved) => {
												if (saved) setMemoryText("");
											});
										},
										children: t("button.addMemory")
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: clsx(TaskBoardModal_module_css_default.memoryList),
								children: [task.entries.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: clsx(TaskBoardModal_module_css_default.empty),
									children: t("memory.empty")
								}), [...task.entries].reverse().map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
									className: clsx(TaskBoardModal_module_css_default.memoryCard, entry.verification === "superseded" && TaskBoardModal_module_css_default.memorySuperseded),
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: clsx(TaskBoardModal_module_css_default.memoryMeta),
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: clsx(TaskBoardModal_module_css_default.kindPill),
													children: memoryKindLabel(entry.kind, t)
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: clsx(TaskBoardModal_module_css_default.verification, TaskBoardModal_module_css_default[`verification_${entry.verification}`]),
													children: verificationLabel(entry.verification, t)
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: entry.source.kind === "user" ? t("memory.sourceUser") : interpolate(t("memory.sourceSession"), { session: String(entry.source.sessionId).slice(0, 8) }) }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTimestamp(entry.createdAt) })
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: entry.text }),
										!task.archived && entry.verification !== "superseded" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: clsx(TaskBoardModal_module_css_default.memoryActions),
											children: [entry.source.kind === "session" && entry.verification === "unverified" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
												variant: "ghost",
												size: "sm",
												disabled: busy,
												onClick: () => onMarkMemory(entry, "verified"),
												children: t("button.verify")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
												variant: "ghost",
												size: "sm",
												disabled: busy,
												onClick: () => onMarkMemory(entry, "superseded"),
												children: t("button.supersede")
											})]
										})
									]
								}, entry.id))]
							})
						]
					})
				]
			});
		}
		function TaskStatusControl({ t, value, disabled = false, onChange }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: clsx(TaskBoardModal_module_css_default.statusControl, disabled && TaskBoardModal_module_css_default.statusControlLocked),
				"data-lane": value,
				title: disabled ? t("task.statusLocked") : t("task.status"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: clsx(TaskBoardModal_module_css_default.statusDot) }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: clsx(TaskBoardModal_module_css_default.statusLabel),
						children: t(`board.${value}`)
					}),
					!disabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: clsx(TaskBoardModal_module_css_default.statusChevron),
						"aria-hidden": "true",
						children: "⌄"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
						value,
						disabled,
						"aria-label": t("task.status"),
						onChange: (event) => onChange(event.target.value),
						children: TASK_LANES.map((status) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: status,
							children: t(`board.${status}`)
						}, status))
					})
				]
			});
		}
		function CreateTaskPanel({ t, workspaces, preferredWorkspace, remote, onCancel, onCreated, onError }) {
			const [workspaceId, setWorkspaceId] = (0, react.useState)(preferredWorkspace ?? workspaces[0]?.workspaceId);
			const [title, setTitle] = (0, react.useState)("");
			const [objective, setObjective] = (0, react.useState)("");
			const [acceptanceCriteria, setAcceptanceCriteria] = (0, react.useState)("");
			const [owner, setOwner] = (0, react.useState)("");
			const [submitting, setSubmitting] = (0, react.useState)(false);
			const submit = async () => {
				if (workspaceId === void 0 || title.trim() === "" || objective.trim() === "" || submitting) return;
				setSubmitting(true);
				try {
					await onCreated(await remote.create({
						workspaceId,
						title: title.trim(),
						objective: objective.trim(),
						acceptanceCriteria: acceptanceCriteria.trim(),
						owner: owner.trim()
					}));
				} catch (cause) {
					onError(errorMessage(cause));
				} finally {
					setSubmitting(false);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: clsx(TaskBoardModal_module_css_default.panelBackdrop),
				role: "presentation",
				onMouseDown: (event) => {
					if (event.target === event.currentTarget) onCancel();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: clsx(TaskBoardModal_module_css_default.createPanel),
					role: "dialog",
					"aria-label": t("button.newTask"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("button.newTask") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							onClick: onCancel,
							"aria-label": t("button.cancel"),
							children: "×"
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("form.workspace") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
							value: workspaceId,
							onChange: (event) => setWorkspaceId(event.target.value),
							children: workspaces.map((workspace) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: workspace.workspaceId,
								children: workspace.title
							}, workspace.workspaceId))
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("form.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							autoFocus: true,
							value: title,
							onChange: (event) => setTitle(event.target.value),
							placeholder: t("form.titlePlaceholder")
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("form.objective") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							rows: 5,
							value: objective,
							onChange: (event) => setObjective(event.target.value),
							placeholder: t("form.objectivePlaceholder")
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("form.acceptance") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							rows: 4,
							value: acceptanceCriteria,
							onChange: (event) => setAcceptanceCriteria(event.target.value),
							placeholder: t("form.acceptancePlaceholder")
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("form.owner") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							value: owner,
							onChange: (event) => setOwner(event.target.value),
							placeholder: t("form.ownerPlaceholder")
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "ghost",
							onClick: onCancel,
							children: t("button.cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							onClick: () => {
								submit();
							},
							disabled: submitting || workspaceId === void 0 || title.trim() === "" || objective.trim() === "",
							children: submitting ? t("button.creating") : t("button.create")
						})] })
					]
				})
			});
		}
		function DeleteTaskPanel({ t, task, sessionCount, busy, onCancel, onConfirm }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: clsx(TaskBoardModal_module_css_default.panelBackdrop),
				role: "presentation",
				onMouseDown: (event) => {
					if (event.target === event.currentTarget && !busy) onCancel();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: clsx(TaskBoardModal_module_css_default.deletePanel),
					role: "alertdialog",
					"aria-labelledby": "delete-task-title",
					"aria-describedby": "delete-task-description",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							id: "delete-task-title",
							children: t("delete.title")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							onClick: onCancel,
							disabled: busy,
							"aria-label": t("button.cancel"),
							children: "×"
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: "delete-task-description",
							className: clsx(TaskBoardModal_module_css_default.deleteCopy),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: interpolate(t("delete.message"), { title: task.title }) }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: interpolate(t("delete.impact"), {
									memories: task.entries.length,
									sessions: sessionCount
								}) }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: clsx(TaskBoardModal_module_css_default.keepSessions),
									children: t("delete.keepSessions")
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "ghost",
							onClick: onCancel,
							disabled: busy,
							children: t("button.cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							onClick: onConfirm,
							disabled: busy,
							children: t("delete.confirm")
						})] })
					]
				})
			});
		}
		function ArchiveTaskPanel({ t, task, sessionCount, busy, onCancel, onConfirm }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: clsx(TaskBoardModal_module_css_default.panelBackdrop),
				role: "presentation",
				onMouseDown: (event) => {
					if (event.target === event.currentTarget && !busy) onCancel();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: clsx(TaskBoardModal_module_css_default.deletePanel),
					role: "alertdialog",
					"aria-labelledby": "archive-task-title",
					"aria-describedby": "archive-task-description",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							id: "archive-task-title",
							children: t("archive.title")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							onClick: onCancel,
							disabled: busy,
							"aria-label": t("button.cancel"),
							children: "×"
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: "archive-task-description",
							className: clsx(TaskBoardModal_module_css_default.deleteCopy),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: interpolate(t("archive.message"), { title: task.title }) }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: interpolate(t("archive.sessions"), { sessions: sessionCount }) }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: clsx(TaskBoardModal_module_css_default.keepSessions),
									children: t("archive.restoreHint")
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "ghost",
							onClick: onCancel,
							disabled: busy,
							children: t("button.cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							onClick: onConfirm,
							disabled: busy,
							children: t("archive.confirm")
						})] })
					]
				})
			});
		}
		//#endregion
		//#region \0dsh-css:/data/data/com.dsharnessmobile.shell/files/home/.local/share/pnpm/store/v10/tmp/_tmp_8739_7f5bec9718c31668990e81afb8151345/src/client/TaskBoardAction.module.css.mjs
		const css$1 = ".xiC09G_rowRail,.xiC09G_rowWide{box-sizing:border-box;color:inherit;cursor:pointer;font:inherit;background:0 0;border:none;flex:none;align-items:center;gap:8px;font-size:14px;line-height:22px;display:flex;overflow:hidden}.xiC09G_rowWide{border-radius:12px;width:calc(100% + 4px);height:42px;margin:4px -2px;padding:0 10px 0 8px}.xiC09G_rowRail{border-radius:50%;justify-content:center;gap:0;width:36px;height:36px;margin:0;padding:0}.xiC09G_rowRail:hover,.xiC09G_rowWide:hover{background:var(--surface-hover,#0000000d)}.xiC09G_icon{color:currentColor;flex:none}.xiC09G_label{white-space:nowrap;text-overflow:ellipsis;min-width:0;overflow:hidden}";
		const tagId$1 = "dsh-task-notice-board/TaskBoardAction.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-task-notice-board";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		var TaskBoardAction_module_css_default = {
			"label": "xiC09G_label",
			"rowWide": "xiC09G_rowWide",
			"icon": "xiC09G_icon",
			"rowRail": "xiC09G_rowRail"
		};
		//#endregion
		//#region src/client/TaskBoardAction.tsx
		/**
		* Task Board action: a sidebar-footer entry that renders one icon in rail
		* mode and a labelled row in wide mode (matching the shipped Settings
		* companion), and on click opens the Task Board modal.
		*
		* The action itself carries no session state; it owns the modal's open flag
		* only. The modal reads / mutates the durable Task store via the remote
		* face passed in through the inject seat, and reads the current-session id
		* imperatively at click time — enough to bind the modal to the session the
		* user is looking at without re-rendering on every session change.
		*/
		/**
		* Sidebar-footer action.
		* @param props - wide-state owner share, locale seat, remote face, and
		* current-session accessor.
		*/
		function TaskBoardAction({ wide, t, remote, sessions, workspaces }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [entryRequest, setEntryRequest] = (0, react.useState)(null);
			const navigationRequest = (0, react.useSyncExternalStore)(subscribeTaskBoardOpenRequest, getTaskBoardOpenRequest, getTaskBoardOpenRequest);
			const handledRequest = (0, react.useRef)(navigationRequest?.revision ?? 0);
			const label = t("sidebar.action.label");
			const tooltip = t("sidebar.action.tooltip");
			(0, react.useEffect)(() => {
				if (navigationRequest === null || navigationRequest.revision === handledRequest.current) return;
				handledRequest.current = navigationRequest.revision;
				setEntryRequest(navigationRequest);
				setOpen(true);
			}, [navigationRequest]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
				label: tooltip,
				delayMs: 500,
				disabled: wide,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: clsx(wide ? TaskBoardAction_module_css_default.rowWide : TaskBoardAction_module_css_default.rowRail),
					"aria-label": tooltip,
					onClick: () => {
						setEntryRequest(null);
						setOpen(true);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskBoardIcon, {
						size: wide ? 16 : 18,
						className: clsx(TaskBoardAction_module_css_default.icon)
					}), wide && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: clsx(TaskBoardAction_module_css_default.label),
						children: label
					})]
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskBoardModal, {
				open,
				entryRequest,
				onClose: () => {
					setOpen(false);
					setEntryRequest(null);
				},
				t,
				remote,
				sessions,
				workspaces
			})] });
		}
		/**
		* Inline SVG for the sidebar icon: a clipboard-with-checkmark glyph that
		* matches the visual weight of the shipped IconSettings / IconNewChat icons.
		* Ships inline so this plugin does not pull in an icon set.
		*/
		function TaskBoardIcon({ size, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: clsx(className),
				xmlns: "http://www.w3.org/2000/svg",
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "3",
						y: "2.5",
						width: "10",
						height: "12",
						rx: "1.4"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5.5 2.5V1.5h5v1" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5.5 8.5l1.7 1.7 3.3-3.5" })
				]
			});
		}
		//#endregion
		//#region \0dsh-css:/data/data/com.dsharnessmobile.shell/files/home/.local/share/pnpm/store/v10/tmp/_tmp_8739_7f5bec9718c31668990e81afb8151345/src/client/TaskReturnAction.module.css.mjs
		const css = ".DPRTpW_trigger{border:1px solid color-mix(in srgb, var(--dsw-alias-border-accent,#0969da) 24%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-accent-subtle,#ddf4ff) 46%, transparent);min-width:0;max-width:min(340px,32vw);min-height:28px;color:var(--dsw-alias-label-accent,#0969da);cursor:pointer;font:inherit;border-radius:8px;align-items:center;gap:5px;padding:3px 8px;font-size:11px;line-height:18px;transition:border-color .14s,background .14s,color .14s;display:inline-flex}.DPRTpW_trigger:hover,.DPRTpW_trigger:focus-visible{border-color:color-mix(in srgb, var(--dsw-alias-border-accent,#0969da) 48%, transparent);background:color-mix(in srgb, var(--dsw-alias-bg-accent-subtle,#ddf4ff) 78%, transparent);color:color-mix(in srgb, var(--dsw-alias-label-accent,#0969da) 86%, #000)}.DPRTpW_trigger:focus-visible{outline:2px solid color-mix(in srgb, var(--dsw-alias-border-accent,#0969da) 34%, transparent);outline-offset:2px}.DPRTpW_trigger svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.45px;flex:none}.DPRTpW_prefix{color:var(--dsw-alias-label-tertiary,#8c959f);flex:none}.DPRTpW_title{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-weight:650;overflow:hidden}.DPRTpW_blankReturn{justify-content:flex-start;width:100%;max-width:920px;padding:0 2px;display:flex}.DPRTpW_blankReturn .DPRTpW_trigger{background:color-mix(in srgb, var(--dsw-alias-bg-accent-subtle,#ddf4ff) 32%, transparent);border-style:dashed;max-width:min(520px,76vw)}";
		const tagId = "dsh-task-notice-board/TaskReturnAction.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-task-notice-board";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var TaskReturnAction_module_css_default = {
			"blankReturn": "DPRTpW_blankReturn",
			"trigger": "DPRTpW_trigger",
			"prefix": "DPRTpW_prefix",
			"title": "DPRTpW_title"
		};
		//#endregion
		//#region src/client/TaskReturnAction.tsx
		/** Task ownership shortcut rendered in the native DSH Session header. */
		function useOwningTask(sessionId, remote) {
			const [task, setTask] = (0, react.useState)(null);
			const ownershipRevision = (0, react.useSyncExternalStore)(subscribeTaskOwnership, getTaskOwnershipRevision, getTaskOwnershipRevision);
			(0, react.useEffect)(() => {
				let current = true;
				setTask(null);
				remote.getTaskForSession(sessionId).then((next) => {
					if (current) setTask(next ?? null);
				}).catch(() => {
					if (current) setTask(null);
				});
				return () => {
					current = false;
				};
			}, [
				ownershipRevision,
				remote,
				sessionId
			]);
			return task;
		}
		function TaskReturnButton({ task, t }) {
			const label = interpolate(t("session.returnToTask"), { title: task.title });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: TaskReturnAction_module_css_default.trigger,
				"aria-label": label,
				title: t("session.returnToTaskHint"),
				onClick: () => {
					requestTaskBoardTask(task.id);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 16 16",
						width: "14",
						height: "14",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.5 3.5 2 8l4.5 4.5M2.5 8H14" })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TaskReturnAction_module_css_default.prefix,
						children: t("session.taskLabel")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TaskReturnAction_module_css_default.title,
						children: task.title
					})
				]
			});
		}
		/** Open the Task that owns the current Session, preserving native Session navigation. */
		function TaskReturnAction({ sessionId, remote, t }) {
			const task = useOwningTask(sessionId, remote);
			if (task === null) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskReturnButton, {
				task,
				t
			});
		}
		/** Return affordance for a blank Session, whose native DSH header is hidden. */
		function BlankTaskReturnAction({ sessionId, useSession, remote, t }) {
			const blank = useSession((state) => state.blank);
			const task = useOwningTask(sessionId, remote);
			if (!blank || task === null) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: TaskReturnAction_module_css_default.blankReturn,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskReturnButton, {
					task,
					t
				})
			});
		}
		//#endregion
		//#region src/client/task-board-remote.ts
		/** Dedicated generic Connection channel registered by the host TaskStore. */
		const CHANNEL = "/task-board-rpc";
		/**
		* Random request-correlation id. Uses `crypto.randomUUID` when available and
		* falls back to a hand-rolled string on older environments — either serves
		* only as an echoed opaque handle for the response envelope.
		*/
		function newRpcId() {
			const c = globalThis.crypto;
			if (c?.randomUUID !== void 0) return c.randomUUID();
			return `dsh-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
		}
		/**
		* Invoke one remote method under the `taskBoard` namespace.
		* @param method - remote method name (e.g. `list`, `create`).
		* @param args - the method's named arguments, exactly as the host expects.
		* @returns the validated business result, or throws on transport / business
		* failures with a message suitable for surfacing in the UI.
		*/
		async function invoke(method, args) {
			const endpoint = method;
			const rpcId = newRpcId();
			const message = {
				type: "client-request",
				rpcId,
				method: endpoint,
				payload: { args }
			};
			const response = await globalThis.fetch(`${CHANNEL}/${endpoint}`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(message)
			});
			if (!response.ok) throw new Error(`transport failure for ${endpoint}: HTTP ${response.status}`);
			const envelope = await response.json();
			if (envelope.type !== "server-response") throw new Error(`unexpected envelope for ${endpoint}: ${JSON.stringify(envelope).slice(0, 200)}`);
			if (envelope.rpcId !== rpcId) throw new Error(`rpcId mismatch for ${endpoint}: sent ${rpcId}, got ${envelope.rpcId}`);
			if (!envelope.result.ok) {
				const error = envelope.result.error;
				throw new Error(`${error.message} (${error.code})`);
			}
			return envelope.result.value;
		}
		/** The one shared instance the UI consumes. */
		const taskBoardRemote = {
			create: (input) => invoke("create", { input }),
			get: (id) => invoke("get", { id }),
			list: () => invoke("list", {}),
			update: (id, expectedRevision, input) => invoke("update", {
				id,
				expectedRevision,
				input
			}),
			remove: (id, expectedRevision) => invoke("remove", {
				id,
				expectedRevision
			}),
			listAssignments: () => invoke("listAssignments", {}),
			assignSession: (sessionId, taskId) => invoke("assignSession", {
				sessionId,
				taskId
			}),
			unassignSession: (sessionId) => invoke("unassignSession", { sessionId }),
			getAssignment: (sessionId) => invoke("getAssignment", { sessionId }),
			getTaskForSession: (sessionId) => invoke("getTaskForSession", { sessionId }),
			readSessionTranscript: (taskId, sessionId, beforeSeq) => invoke("readSessionTranscript", {
				taskId,
				sessionId,
				...beforeSeq === void 0 ? {} : { beforeSeq }
			}),
			addMemory: (id, expectedRevision, input) => invoke("addMemory", {
				id,
				expectedRevision,
				input
			}),
			setMemoryVerification: (id, entryId, expectedRevision, verification) => invoke("setMemoryVerification", {
				id,
				entryId,
				expectedRevision,
				verification
			})
		};
		//#endregion
		//#region src/client/index.ts
		/** Dictionary namespace owned by this plugin. */
		const NS = "taskBoard";
		/**
		* Required client-side services. `sessions` supplies the current-session id
		* to the click handler; `locale` is the standard-kit locale seat; `slots`
		* mounts the sidebar entry. `remote` is intentionally NOT injected — the
		* plugin calls the RPC channel through a direct-fetch caller (see
		* ./task-board-remote.ts) because the harness client-side `ctx.remote` is a
		* proxy over a static list of Typert contributions the boot assembly picks.
		*/
		const inject = [
			"slots",
			"locale",
			"sessions",
			"workspaces"
		];
		/**
		* Client plugin body.
		*
		* The two effects register in a specific order: `ctx.locale.register` first
		* so the sidebar action's registration-time `label` thunk (also read from
		* the standard-kit `t`) has dictionaries to consult, then the slot
		* registration itself. Both are wrapped in `ctx.effect`, so unloading the
		* plugin removes them cleanly.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			const sessions = () => ctx.sessions;
			const workspaces = () => ctx.workspaces;
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "task-notice-board: dictionaries");
			ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: "task-board",
				order: 10,
				locale: NS,
				inject: () => ({
					remote: taskBoardRemote,
					sessions: sessions(),
					workspaces: workspaces()
				})
			}, TaskBoardAction));
			ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({
				name: "conversation.session.header.actions",
				id: "task-return",
				order: 5,
				locale: NS,
				inject: () => ({ remote: taskBoardRemote })
			}, TaskReturnAction));
			ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
				name: "conversation.input.dock",
				id: "task-return-blank",
				order: -20,
				locale: NS,
				inject: () => ({ remote: taskBoardRemote })
			}, BlankTaskReturnAction));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map