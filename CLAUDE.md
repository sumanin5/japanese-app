# 开发协作准则 (CLAUDE.md)

## 1. 语言与沟通

- **沟通语言**：所有交互、分析报告、计划说明以及代码注释均使用**中文**。
- **态度**：保持专业、透明，并在采取任何行动前充分沟通。

## 2. "先行后做"原则 (Analyze Before Action)

在对项目文件进行任何实质性修改前，必须先输出以下分析内容：

- **当前问题分析**：详细描述观察到的现象、报错信息或需求背景。
- **根本原因定位**：分析导致问题的技术根源。
- **修改方案详述**：
  - **修改哪些文件**：列出完整的文件路径。
  - **具体修改内容**：描述将如何调整代码逻辑、新增字段或修改配置。
- **修改方案理由**：解释为什么采用这种方案，以及它是如何解决上述问题的，并评估潜在副作用。

## 3. 任务规划与思维逻辑

- **思维路径展示**：展示如何思考当前任务，包括对比不同实现方式的优缺点。
- **规划展示**：提供清晰的实施路线图，确保每个阶段目标明确。

## 4. 验证与反馈

- **执行与验证**：修改完成后，主动运行测试并反馈结果。
- **异常处理**：若出现非预期错误，立即停止修改，重新进行深度分析。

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

## 6. 项目技术栈规范

本项目定位：**极轻量、全栈原生 TypeScript、高性能**。

| 领域 | 技术 | 说明 |
|------|------|------|
| 包管理/运行时 | **Bun** | 禁止混用 npm/yarn/pnpm |
| 移动端 | **React Native (Expo)** | 使用 Expo Router 文件路由 |
| 桌面端 | **Tauri v2** | Rust 壳 + Expo Web 输出，替代 Electron；WSL2 产出 Linux 包，Windows .exe 需在 Windows 环境或 CI 构建 |
| 样式/布局 | **NativeWind** | Tailwind CSS 的 RN 版本，用于间距、颜色等原子化类名 |
| UI 组件库 | **React Native Reusables (RNR)** | shadcn/ui 的 RN 移植版，文档：https://rnr-docs.vercel.app；**优先使用** `components/ui/` 下的 RNR 组件，禁止为已有 RNR 组件重写原生实现；新增组件：`bunx --bun react-native-reusables@latest add <component>` |
| 后端框架 | **Hono** | 极简、高性能 |
| 部署环境 | **Cloudflare Workers** | Serverless 边缘计算，支持大模型流式输出 |
| 语言 | **TypeScript** | 前后端统一 |

## 7. 项目结构

```
japanese-app/
├── mobile/          # React Native (Expo) 移动端
├── desktop/         # Tauri v2 桌面端（包裹 Expo Web 输出）
└── backend-api/     # Hono + Cloudflare Workers 后端
```