# dsh-task-notice-board 验证地图（Verification map）

本文件记录本仓当前可执行的验证入口、固定正例/负例与尚未验证的边界，供改动前后定位回归范围。
它是文档，不改变既有行为、验收合同或授权；如与源码/测试不一致，以仓库当前实现与独立审查为准。

## 1. 版本绑定

| 项 | 值 |
| --- | --- |
| 仓库 | `reknottycat/dsh-task-notice-board`（github） |
| 默认分支 | `main` |
| 地图绑定 commit | `b11aaec7c248235a835fc49746dd913beeaaf7b5` |
| 采集日期（UTC） | 2027-01-01 |

## 2. 核心行为、入口与可观察结果

| 核心行为 / 模块 | 具体入口 | 可观察结果 / 已验证事实 | 错误 / 取消 / 边界 |
| --- | --- | --- | --- |
| Workspace→Task→Session 导航树与 Task/Session 四泳道（To do/In progress/Needs you/Done；Ready/Running/Needs you/Ended） | README.md、dist/**、cordis.patch.yml、package.json | README 声明；未在宿主验证 | Task 状态来源单一：Session 链接不得静默移动 Task 状态，只有挂起 Session 交互可临时覆盖 |
| Session 归属约束：首次模型步后不可静默换 Task；每个会话显示所属 Task | README Current capabilities | 文档声明；未实测 | 归属篡改必须拒绝（真实宿主验证） |
| 任务长期记忆与持久化更新，不复制原始 transcript | README：durable findings / retained updates / Task-scoped long-term memory | 文档声明 | 不得泄漏跨任务上下文；旧更新可搜索 |
| 原生审批/提问/计划评审汇入 Needs-you 泳道；需你处理状态 | README、dist/** | 未验证 | 不得吞掉或误清挂起交互 |

## 3. 已执行的验证（隔离副本；精确绑定上述 commit）

当前没有已执行的自动检查；本文件仅登记文档/树核对事实，未运行测试，不构成行为通过。

## 4. 固定负例与边界预期

- 已首次运行的 Session 静默切换 Task → 必须拒绝（待宿主验证）
- 把 Session 链接变化直接当 Task 状态变化 → 违反单一状态来源，应拒绝
- 把无测试的文档登记称为已验证的多会话协作 → 禁止

## 5. 未验证 / 限制（必须保留，不得当作通过）

- npm 安装、DSH 宿主加载、四泳道与 Session 归属行为、审批/提问通知
- 自动测试（树清单未见 test/spec）
- GitHub Actions（无 workflows）
- 非 Fast 档位回执未核
- CI 状态：本文件所在 PR 的 checks 以平台实时读回为准；若仓库没有相应 workflow，则不存在 CI 结果，不能声称满足「必需 CI 绿」。
- 真实外部系统/生产/模型/设备/支付或交易等环境均未因本文件而获得授权或验证。

## 6. 维护

- dist/**、cordis.patch.yml、README 行为列表变化或 DSH 宿主升级时；main head 变化时。
- 维护触发：默认分支 head 变化，或本文件列出的入口/脚本/测试/策略发生变化时，重新运行并更新绑定 commit 与实测记录。
- 维护者：仓库所有者/维护者；请勿把本文件当作生产验收或合并授权。
