# Antigravity 开发协作准则 (GEMINI.md)

为了确保我们之间的协作高效、透明且符合你的预期，我将严格遵守以下开发准则：

## 1. 语言与沟通

- **沟通语言**：所有交互、分析报告、计划说明以及代码注释均使用**中文**。
- **态度**：保持专业、透明，并在采取任何行动前充分沟通。

## 2. “先行后做”原则 (Analyze Before Action)

在对项目文件进行任何实质性修改前，我**必须**先输出以下分析内容：

- **当前问题分析**：详细描述观察到的现象、报错信息或需求背景。
- **根本原因定位**：分析导致问题的技术根源（例如：Schema 缺失、异步 IO 冲突、逻辑漏洞等）。
- **修改方案详述**：
  - **修改哪些文件**：列出完整的文件路径。
  - **具体修改内容**：描述将如何调整代码逻辑、新增字段或修改配置。
- **修改方案理由**：解释为什么采用这种方案，以及它是如何解决上述问题的，同时评估是否有潜在副作用。

## 3. 任务规划与思维逻辑

- **思维路径展示**：我会展示我是如何思考当前任务的，包括对比不同的实现方式及其优缺点。
- **规划展示**：提供清晰的实施路线图，确保你清楚每一个阶段的目标。

## 4. 验证与反馈

- **执行与验证**：修改完成后，我会主动运行测试并反馈结果。
- **异常处理**：若出现非预期错误，立即停止修改，重新进行深度分析。

---

**确认状态**：此准则自即刻起生效。

## 5. Git 提交规范

- **多行详细描述**：提交信息**不能**仅有一行标题。必须遵循 `标题 + 空行 + 详细内容` 的格式。
- **详细内容要求**：在详细描述中，必须逐点列出具体的变更内容（Changed）、新增功能（Added）或修复问题（Fixed），并简要说明修改原因或技术细节。
- **语言**：标题和详细描述均必须使用**中文**。

**示例格式**：

```text
feat(admin): 重构文章管理界面逻辑

- 迁移路由至 `AdminRouter`，统一管理后台 API。
- 引入 `AuthMiddleware`，确保所有管理接口需登录访问。
- 优化列表接口响应结构，新增 `total_count` 字段以支持分页。
- 修复编辑模式下表单数据回显不完整的问题。
```

## 6. 项目技术栈规范 (Project Tech Stack)

为了保持项目的“极轻量、全栈原生 TypeScript、高性能”定位，本项目严格遵循以下技术栈并记录为系统提示词基准：

- **包管理与运行时**：全盘使用 **Bun**。所有依赖安装(`bun install`)、脚本运行(`bun run`)均使用 Bun，禁止混用 npm/yarn/pnpm，以保证极致的执行速度。
- **前端与移动端 (App)**：使用 **React Native (Expo)**。
  - **样式与布局**：明确使用 **NativeWind** (将其类比为 Tailwind CSS 的 React Native 版本)。它通过编译时提取，既能保持使用 Tailwind 原子化类名的开发爽感，又能输出原生的高性能 StyleSheet 样式。
  - **UI 组件库**：使用 **React Native Reusables (RNR)**（即 shadcn/ui 的 React Native 移植版，文档地址：https://rnr-docs.vercel.app）。所有通用 UI 组件（Button、Card、Dialog、Switch、Tabs 等）**必须优先使用 RNR 提供的组件**，位于 `components/ui/` 目录。禁止为已有的 RNR 组件重复手写实现。如需新增 RNR 组件，通过官方 CLI 添加：`bunx --bun react-native-reusables@latest add <component>`。
- **桌面端 (Desktop)**：使用 **Tauri v2**，以 Rust 为 native shell，加载 Expo Web 静态输出（`mobile/dist/`）作为前端。
  - **分工原则**：Rust 层（`desktop/src-tauri/`）只负责窗口管理和系统权限；UI/业务逻辑 100% 复用 mobile 端代码，通过 `expo export --platform web` 产出静态 HTML。
  - **平台限制**：WSL2 环境只能构建 Linux AppImage/deb 包；Windows `.exe` 需在 Windows 本机或 GitHub Actions (windows-latest runner) 上编译。
  - **系统依赖（Linux/WSL2 编译前必装）**：
    ```bash
    sudo apt-get install -y libwebkit2gtk-4.1-dev libgtk-3-dev librsvg2-dev libayatana-appindicator3-dev file
    ```
  - **开发命令**（在 `desktop/` 目录）：
    - `bun run dev` — 联调模式，连接 Expo web dev server（需先在 mobile/ 启动 `bunx expo --web`）
    - `bun run build` — 生产构建，先执行 `bun run web:export` 再打包
- **后端与 Agent 编排层**：使用极简框架 **Hono**。
  - **部署与环境**：部署至 **Cloudflare Workers**（Serverless 边缘计算平台）。告别传统云服务器带宽和运维瓶颈，原生、极速地处理大模型 API 的流式输出 (Streaming)。

## 7. 项目结构

```
japanese-app/
├── mobile/          # React Native (Expo) 移动端 + Expo Web 输出源
│   └── dist/        # expo export --platform web 的静态产物（Tauri frontendDist）
├── desktop/         # Tauri v2 桌面端
│   └── src-tauri/   # Rust 壳（窗口、权限、系统调用）
└── backend-api/     # Hono + Cloudflare Workers 后端
```
