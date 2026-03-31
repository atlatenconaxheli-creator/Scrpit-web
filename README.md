# Wangzhan

公司官网静态宣传站项目。

## 项目定位

本项目用于构建 `Script` 的品牌宣传官网，核心目标是：

- 讲清楚产品价值
- 面向创作者与发行方完成转化
- 后续通过 GitHub 管理代码，并部署到 Cloudflare Pages

当前版本以单页静态官网为主，优先实现视觉表达、内容结构、响应式体验与基础交互。

## 技术方案

- 构建工具：`Vite`
- 页面形式：单页静态官网
- 语言：`HTML`、`CSS`、`JavaScript`
- 部署目标：`GitHub + Cloudflare Pages`
- 后续扩展：`Cloudflare Pages Functions + D1`

## 当前目录结构

```text
wangzhan/
├── PRD.doc
├── README.md
├── index.html
├── package.json
├── wrangler.toml
├── vite.config.js
├── db/
│   └── schema.sql
├── docs/
│   └── references/
├── public/
│   ├── icons/
│   └── images/
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   ├── data/
│   ├── scripts/
│   ├── sections/
│   └── styles/
└── functions/
    └── api/
        └── messages.js
```

## 目录说明

- `PRD.doc`：原始产品需求文档
- `docs/`：设计说明、文案草案、竞品拆解等项目文档
- `public/`：直接对外暴露的静态资源
- `public/icons/`：包含当前头部品牌 logo 资源，可直接替换更新
- `src/`：官网主要源码目录
- `src/data/`：页面文案与结构化数据
- `src/scripts/`：页面交互脚本
- `src/styles/`：全局样式、动效和响应式样式
- `functions/`：Cloudflare Pages Functions 服务端逻辑
- `functions/api/messages.js`：黑板留言的读取、提交、撤回接口
- `db/schema.sql`：D1 数据库初始化 SQL
- `wrangler.toml`：Cloudflare Pages 与 D1 绑定配置

## 开发命令

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

使用 Cloudflare Functions + D1 的正式本地预览：

```bash
npm run cf:preview
```

构建生产包：

```bash
npm run build
```

本地预览构建结果：

```bash
npm run preview
```

## 当前开发阶段

已完成：

- 项目基础目录结构
- README 初始说明
- 前端工程基础配置
- 首页首版结构与视觉实现
- Hero 区剧本风格反馈黑板与横向弹幕演示
- Cloudflare Pages Functions + D1 留言接口骨架
- 整体前端视觉系统刷新，优化字体层级、排版节奏、区块构图与交互质感
- 首页视觉方向切换为“推理分析中枢”，强化逻辑推演、结构判断与证据分析感
- 页面文案表达统一收口，避免使用“不是……而是……”及相近对立式句法

进行中：

- 基础交互与响应式细化
- Cloudflare 正式部署配置完善

待完成：

- 创建真实 D1 数据库并绑定到 Cloudflare Pages
- 接入留言审核和敏感词处理

## 页面规划

首页按以下内容结构实现：

1. Hero 首屏
2. 问题区
3. 解决方案区
4. 产品展示区
5. 双边价值区
6. 流程区
7. 当前阶段区
8. CTA 转化区
9. Footer

## 文案原则

页面文案默认遵循以下约束：

- 优先面向中文用户阅读习惯，避免过多英文标签与生硬直译
- 强调“成功率、结构、风险控制、可控性”
- 避免把产品表达成普通 AI 写作工具或内容平台
- 句子保持自然、清晰、易理解
- 避免使用“不是……而是……”及类似强对立表达，在不改变原意的前提下改为更直接的中文叙述

## 视觉方向

当前页面采用 `推理分析中枢` 风格，核心特征包括：

- 深色、克制、理性的整体氛围
- 结构线、节点、分析路径与关系网络式视觉元素
- 更强调“逻辑判断、推演、审查、证据分析”的产品气质
- 保留剧本杀语境中的悬疑感，但不过度戏剧化

## 当前交互模块

当前首页已经包含一个前端演示版“反馈黑板”模块：

- 位于首屏右侧
- 支持用户输入一句吐槽并发送到黑板
- 留言会以横向弹幕的方式流动展示
- 支持撤回当前会话中最近发出的一条留言
- 当前已接入 Cloudflare Functions + D1 的正式接口结构
- 在本地普通预览模式下，会自动回退到 `localStorage` 保存留言
- 页面刷新后可重新读取已保存留言

## Cloudflare 配置步骤

正式启用 D1 前，请先完成以下配置：

1. 创建 D1 数据库

```bash
npx wrangler d1 create wangzhan-feedback
```

2. 把返回的数据库 ID 写入 `wrangler.toml` 中的：

- `database_id`
- `preview_database_id`

3. 执行数据库初始化 SQL：

```bash
npx wrangler d1 execute wangzhan-feedback --file=./db/schema.sql
```

4. 在 Cloudflare Pages 项目中添加 D1 绑定：

- Binding 名称：`FEEDBACK_DB`
- 绑定到你刚创建的 D1 数据库

5. 本地预览正式版：

```bash
npm run cf:preview
```

## 部署方向

建议流程：

1. 本地开发
2. 提交到 GitHub 仓库
3. 在 Cloudflare Pages 连接 GitHub
4. 配置构建命令 `npm run build`
5. 配置输出目录 `dist`
6. 绑定正式域名

## 备注

后续每次新增功能、目录、命令或部署步骤时，都要同步更新本文档，保持 README 与实际项目状态一致。
当前问卷入口已改为“独立填写窗”方案：点击首页 CTA 按钮后，会在单独窗口中打开飞书问卷，而不是继续在站内通过 `iframe` 嵌入。这样可以显著减少首页等待时间，并避免第三方问卷页面拖慢官网首屏交互。
Cloudflare Pages 当前已绑定真实 D1 数据库 `wangzhan-feedback`，`wrangler.toml` 中的 `FEEDBACK_DB` 已改为正式数据库 ID，可用于后续 Pages Functions 部署。

本轮已继续深化首页首屏冲击力、黑板真实感与移动端排版，并补充了更细的交互表现。
“产品展示”板块现已替换为“核心系统”五卡布局，导航文案同步调整为“核心系统”。
“核心系统”板块文案已继续收口，去除“不是……而是……”及相近表达，同时保持原意不变。
CTA 区现已改为“麦客表单跳转按钮 + 回站弹出联系二维码”的结构。正式启用时需要在 `src/data/site.js` 中填写麦客表单链接，并将麦客表单的提交成功跳转地址设置为官网地址加成功参数，例如 `https://你的域名/?contact=submitted#cta`。
CTA 入口文案已调整为更适合官网展示的邀请式表达，相关标题、按钮和弹窗说明统一收口在 `src/data/site.js` 中维护。
首页中的 CTA 说明卡、开发期链接提示和页脚展示页描述已移除，保留更干净的官网首屏呈现。
当前“来加入我们吧”按钮已改为站内问卷弹窗，默认使用 `iframe` 嵌入飞书问卷，并保留备用外链入口。如果飞书分享页限制外部嵌入，则需要使用新窗口跳转方案或改为自建表单。
问卷弹窗已改为按需加载：用户点击按钮后才会开始请求飞书问卷资源，以减少首页初始加载压力。同时弹窗尺寸已扩大，优先展示更多问卷内容，提升填写便利性。
