# 假名道场 · 桌面端

基于 **Tauri v2 + Expo Web** 构建的 Windows 桌面应用。Tauri 作为薄壳包裹 Expo 导出的静态 Web 产物，最终打包为 5–10 MB 的原生安装包。

---

## 架构

```
mobile/               ← React Native / Expo 源码（共用逻辑）
  └── dist/           ← expo export 导出的静态 Web 文件（由 Tauri 打包）

desktop/
  ├── src-tauri/      ← Rust 后端（窗口管理、系统调用）
  │   ├── tauri.conf.json
  │   └── src/
  └── package.json

.github/workflows/
  └── build-desktop.yml  ← GitHub Actions 自动构建 Windows 安装包
```

---

## 环境要求

| 工具 | 版本 | 说明 |
|------|------|------|
| [Bun](https://bun.sh) | ≥ 1.0 | 包管理 / 运行时 |
| [Rust](https://rustup.rs) | stable | Tauri 后端编译 |
| libwebkit2gtk-4.1 | — | **仅 Linux 本地预览需要** |

**安装 Linux 系统依赖（WSL2 / Ubuntu，首次）：**
```bash
sudo apt update && sudo apt install -y \
  libwebkit2gtk-4.1-dev \
  libgtk-3-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev
```

**Windows 本地构建无需额外依赖**，直接安装 Bun + Rust 即可。

---

## 日常开发

### 方式一：纯 Web 预览（最快，无需 Tauri）

```bash
cd mobile
bun install          # 首次
bunx expo start --web
# 浏览器访问 http://localhost:8081
```

适合快速调整 UI、验证组件逻辑，页面热更新即时生效。

### 方式二：Tauri 窗口预览（接近真实桌面效果）

需要先安装上面的 Linux 系统依赖。

```bash
# 终端 1 — 启动 Expo Web Dev Server
cd mobile && bunx expo start --web

# 终端 2 — 启动 Tauri（连接到上方 devUrl: http://localhost:8081）
cd desktop && bun run dev
```

Tauri 会打开一个原生窗口，内嵌 Expo Web 的热更新页面。

---

## 提交代码

正常 `git add + git commit + git push` 即可。

代码推送到 `master` 分支后，`.github/workflows/build-desktop.yml` 会**自动触发**，
在 GitHub 的 `windows-latest` 机器上构建 Windows 安装包。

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
