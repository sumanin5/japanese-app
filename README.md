# 假名道场

日语假名学习应用，覆盖移动端（Android / iOS）、桌面端（Windows / Linux / macOS）与后端 API。

| 子项目 | 技术 | 说明 |
|--------|------|------|
| `mobile/` | React Native · Expo | Android / iOS 移动 App |
| `desktop/` | Tauri v2 · Expo Web | Windows 桌面应用（Tauri 包裹 Expo Web 输出） |
| `backend-api/` | Hono · Cloudflare Workers | 边缘计算 API |

---

## 架构

```
mobile/               ← React Native / Expo 源码（移动端 + Web 共用）
  └── dist/           ← expo export --platform web 输出，供 Tauri 打包

desktop/
  ├── src-tauri/      ← Rust 后端（窗口管理、系统调用）
  │   ├── tauri.conf.json
  │   └── src/
  └── package.json

backend-api/          ← Hono + Cloudflare Workers API 服务

.github/workflows/
  └── build-desktop.yml  ← GitHub Actions 自动构建 Windows 安装包
```

---

## 环境要求

| 工具 | 版本 | 说明 |
|------|------|------|
| [Bun](https://bun.sh) | ≥ 1.0 | 包管理 / 运行时 |
| [Rust](https://rustup.rs) | stable | Tauri 后端编译 |
| libwebkit2gtk-4.1 | — | **仅 Linux 本地 Tauri 预览需要** |

**WSL2 / Ubuntu 系统依赖（首次，用于 Tauri 本地预览）：**
```bash
sudo apt update && sudo apt install -y \
  libwebkit2gtk-4.1-dev \
  libgtk-3-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev
```

**Windows 本地构建无需额外依赖**，直接安装 Bun + Rust 即可。

---

## 移动端开发

```bash
cd mobile
bun install
bun run android   # Android（需要 Android Studio + 模拟器或真机）
bun run ios       # iOS（需要 macOS + Xcode）
bun run web       # 浏览器调试
```

打包发布通过 EAS Build 完成：
```bash
bunx eas build --platform android   # 构建 Android APK / AAB
bunx eas build --platform ios       # 构建 iOS IPA
```

---

## 后端 API 开发

```bash
cd backend-api
bun install
bun run dev       # 本地开发（Wrangler 模拟 Workers 环境）
bun run deploy    # 部署到 Cloudflare Workers
```

---

## 桌面端开发

### 方式一：纯 Web 预览（最快，无需 Tauri）

```bash
cd mobile
bun install
bunx expo start --web
# 浏览器访问 http://localhost:8081
```

### 方式二：Tauri 窗口预览（接近真实桌面效果）

需先安装上方 Linux 系统依赖。

```bash
# 终端 1 — 启动 Expo Web Dev Server
cd mobile && bunx expo start --web

# 终端 2 — 启动 Tauri
cd desktop && bun run dev
```

Tauri 会打开一个原生窗口，内嵌热更新页面。

---

## 提交与部署

正常 `git add + git commit + git push` 即可。

推送到 `master` 分支后，`.github/workflows/build-desktop.yml` 会**自动触发**，
在 GitHub 的 `windows-latest` 机器上构建 Windows 桌面安装包。

---

## 获取 Windows 安装包

1. 打开 GitHub 仓库 → **Actions** 标签页
2. 找到最新一次 `构建 Windows 桌面应用` 运行记录
3. 点击进入 → 底部 **Artifacts** 区域下载 `kana-dojo-windows-xxx.zip`
4. 解压后得到：
   - `假名道场_0.1.0_x64-setup.exe`（NSIS 安装程序）
   - `假名道场_0.1.0_x64_en-US.msi`（MSI 安装包）

---

## 手动触发构建

在 GitHub Actions 页面点击 **Run workflow** 按钮可手动触发，无需推送代码。

---

## 本地图标生成（首次 / 更换图标时）

将新图标（1024×1024 PNG）放到 `src-tauri/icons/icon.png`，然后运行：

```bash
cd desktop
bunx tauri icon src-tauri/icons/icon.png
# 自动生成 .ico .icns 以及各尺寸 PNG
```
