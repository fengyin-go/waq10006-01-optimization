# 文档审校台

技术写作团队审校文档，核对术语与交叉引用后保存可重新打开。

界面使用 Vue 3 + Vite + TypeScript。业务数据由
`frontend/src/data/` 下的本地数据层提供：首次打开用示例数据播种，之后的登记、筛选与状态流转
结果都持久化在浏览器 `localStorage` 里，刷新或重开浏览器都还在。dev server 已关掉自动打开页面，
启动后按终端打印的地址手工打开。

## 目录结构

```text
.
├── frontend/                 Vue 3 + Vite + TypeScript 前端（唯一运行单元）
│   ├── src/views/WorkbenchView.vue|tsx  全部模块共享工作台
│   ├── src/domain/           每个模块独立数据计算与状态逻辑
│   ├── src/api/local-service.ts   本地数据服务：列表、筛选、动作流转、导出
│   ├── src/data/             模块元数据 / 示例数据 / localStorage 持久化
│   └── vite.config.ts        dev server 配置（open: false，无 /api 代理）
├── .gitignore
└── docker-compose.yml
```

## 启动

```bash
cd frontend
npm ci
npm run dev
```

前端默认监听 `http://127.0.0.1:5173/`，dev server 不会自动打开浏览器，需要自己访问。

生产构建：

```bash
cd frontend
npm run build
```

## 业务模块

| 模块 | 目录 | 业务对象 | 主要字段 |
| --- | --- | --- | --- |
| 文档稿件 | `manuscript` | 文档稿件 | 文档标题、文档编号、版本标识 |
| 审阅任务 | `reviewtask` | 审阅任务 | 任务编号、审阅范围、审阅人 |
| 审阅意见 | `comment` | 审阅意见 | 意见编号、所在段落、意见类型 |
| 修订追踪 | `tracking` | 修订追踪 | 修订项编号、修订类型、影响段落 |
| 体例检查 | `stylecheck` | 体例检查 | 检查项名称、适用范围、检查结果 |
| 术语表 | `glossary` | 术语表 | 术语原文、推荐译名、所属领域 |
| 交叉引用 | `crossref` | 交叉引用 | 引用来源、引用目标、引用类型 |
| 图表清单 | `figuretable` | 图表清单 | 图表编号、图表标题、所在章节 |
| 公式校验 | `equation` | 公式校验 | 公式编号、变量说明、约束条件 |
| 引文核对 | `citation` | 引文核对 | 引文编号、原始出处、核对状态 |
| 版本快照 | `snapshot` | 版本快照 | 快照标识、快照时刻、包含章节 |
| 合并审阅 | `mergereview` | 合并审阅 | 合并来源、冲突区域、处理方式 |
| 审批流程 | `approval` | 审批流程 | 流程编号、审批节点、审批人 |
| 发布说明 | `releasenote` | 发布说明 | 发布版本、变更摘要、影响范围 |
| 翻译对照 | `translate` | 翻译对照 | 源语言、目标语言、段落编号 |
| 无障碍审计 | `a11y` | 无障碍审计 | 审计项目、符合等级、审计日期 |
| 元数据索引 | `meta` | 元数据索引 | 索引项名称、索引值、所属分类 |
| 排班交接 | `workshift` | 排班交接 | 交接时间、接班编辑、未决事项 |

## 校样交付

在业务工作台核准稿件或编校材料后，打开校样交付，选择材料并填写送印刊次、收件方。
生成待印单后可下载文字校样。印务收件页可以填写经办人、确认收件或撤销尚未收件的单据。
历史单据支持重新下载。试用数据保存在当前浏览器。

## 制作读者站点和编辑档

在 frontend 执行 `npm run package:release -- test-edition`。输出在 `out/test-edition/`，
其中 `site/` 是供读者访问的静态站点，`editor-archive/` 是保存在编辑值班环境的调试档。
用 `npm run receipt:check -- test-edition <脚本文件名>`核对该次发布保留的源文件清单。

## 约定

- 所有模块共享 `frontend/src/views/WorkbenchView.vue|tsx`，读写统一走
  `frontend/src/api/local-service.ts`。
- 字段、状态、动作与流转目标集中在 `frontend/src/data/modules.ts`；示例数据在
  `frontend/src/data/seed.ts`。
- 状态流转由 `local-service.ts` 统一落盘，模块级字段校验和动作规则在
  `frontend/src/domain/<模块>.ts`，共享页面不写业务判断。
- 想回到初始数据：清掉浏览器里 `doc-review:entries` 这一项，或调用 `resetModule(模块)`。
