<div align="center">

# FULLBLOOM

**Coffee & Flower Studio · 咖啡与花艺工作室**

*A little space to bloom.*

一个以线上 DIY 插花为核心的沉浸式互动体验网站。

An immersive, interactive DIY flower-arranging experience — not a shop, but a little space to bloom.

</div>

---

## 目录 · Table of Contents

- [在线体验 · Live Demo](#在线体验--live-demo)
- [关于本项目 · About](#关于本项目--about)
- [核心特性 · Features](#核心特性--features)
- [体验流程 · Experience Flow](#体验流程--experience-flow)
- [技术栈 · Tech Stack](#技术栈--tech-stack)
- [本地运行 · Getting Started](#本地运行--getting-started)
- [项目结构 · Project Structure](#项目结构--project-structure)
- [自定义配置 · Customization](#自定义配置--customization)
- [部署上线 · Deployment](#部署上线--deployment)
- [关于 Vibe Coding](#关于-vibe-coding)
- [常见问题 · FAQ](#常见问题--faq)
- [许可 · License](#许可--license)

---

## 在线体验 · Live Demo

| 环境 | 地址 |
| --- | --- |
| 正式上线（GitHub Pages） | https://zhiyuzhou166-dev.github.io/Fullbloom/ |
| 源码仓库（GitHub） | https://github.com/zhiyuzhou166-dev/Fullbloom |

> 每次向 `main` 分支推送代码，GitHub Actions 会自动重新构建并更新网站。
> Every push to `main` triggers an automatic rebuild and updates the live site.

---

## 关于本项目 · About

**中文**

FULLBLOOM 是一家虚拟的咖啡店与花艺工作室。用户走进店铺、选一杯饮品、挑一个插花座位，然后在花艺工作台挑选花材、制作花束、选择包装纸与丝带、写一张贺卡，最后生成属于自己的花束作品并保存或分享。

这不是传统电商网站，也不是商品展示页——**它的核心是体验，不是交易**。全站不包含任何价格、金额、付款或结算信息。

**English**

FULLBLOOM is a virtual coffee shop and floral studio. You step into the store, pick a drink, choose a seating spot, then select flowers, build a bouquet, choose wrapping paper and ribbon, write a greeting card — and finally create, save and share your own floral creation.

This is **not an e-commerce site**. It is an experience, not a transaction. There are no prices, payments or checkout anywhere in the project.

---

## 核心特性 · Features

| 特性 Feature | 说明 Description |
| --- | --- |
| 🖼️ 沉浸式店铺 | 手绘 2.5D 空间插画，左侧咖啡吧台、右侧花艺区，可点击热区进入流程<br>Hand-drawn 2.5D store scene with a clickable coffee bar and flower studio |
| ☕ 饮品选择 | 8 款精品饮品（美式 / 拿铁 / 奶茶 / 招牌），中英文名称与插画<br>8 curated drinks with Chinese & English names and illustrations |
| 🪑 座位选择 | 4 个氛围各异的插花座位，靠窗 / 花园旁 / 中央长桌 / 温馨角落<br>4 seating spots with distinct atmospheres |
| 🌷 13 种花材 | 主花 6 种、配花 4 种、叶材 3 种，支持 5 大色系与按色筛选<br>13 flowers across 3 categories, 5 color palettes and color filtering |
| 💐 动态花束引擎 | 根据花材、数量、颜色实时组合：黄金角分层布局、主花居中、配花填充、叶材外围，自动绘制茎秆——**不是固定图片**<br>Real-time bouquet composition with golden-angle layered layout — never a static image |
| 🎀 包装系统 | 6 种包装纸 + 4 种丝带材质 + 4 种丝带颜色，可自由组合、可不加丝带<br>6 wrapping papers, 4 ribbon materials and 4 ribbon colors, freely combinable |
| 💌 贺卡制作 | 3 种贺卡样式、收件人/祝福语/落款实时编辑、5 条快捷祝福语，可跳过<br>3 card styles with live text editing and 5 quick messages — skippable |
| 📸 真实图片导出 | 将当前作品（花束+包装+丝带+贺卡+Logo+名称）序列化为 PNG 下载，并生成竖版分享卡片<br>Download the actual creation as PNG and generate a vertical social share card |
| 💾 本地持久化 | 用 localStorage 保存完整创作数据，刷新后恢复，支持多份作品管理<br>Save full creations in localStorage, restore after refresh, manage multiple works |
| 📱 响应式 | 桌面 / 平板 / 手机三档布局，移动端无横向溢出<br>Responsive across desktop, tablet and mobile |

---

## 体验流程 · Experience Flow

```
欢迎页  →  店铺空间  →  饮品选择  →  座位选择  →  花材市场  →  实时花束  →  包装台  →  贺卡  →  最终作品  →  保存分享
Welcome → Store Scene → Coffee Bar → Seat      → Flower Market → Bouquet → Wrapping → Card → Final Creation → Save & Share
```

每一步都有清晰的「下一步」和「返回修改」按钮，返回时保留全部选择，不会因误操作丢失进度。
Every step has clear Next / Back controls, and all previous choices are preserved when navigating back.

顶部进度条轻量显示当前所处阶段（01 Welcome → 08 Creation）。
A lightweight progress indicator shows the current stage.

---

## 技术栈 · Tech Stack

| 类别 | 技术 |
| --- | --- |
| 构建工具 | Vite 5 |
| 框架 | React 18 + TypeScript 5 |
| 样式 | Tailwind CSS 3 |
| 动画 | Framer Motion 11 |
| 图标 | Lucide React |
| 状态管理 | React Context + localStorage（无后端） |
| 部署 | GitHub Actions → GitHub Pages |

> 花材与花束全部由本地 SVG 动态绘制，不依赖任何外部图片素材或 API。
> All flowers and bouquets are drawn dynamically from local SVG — no external images or APIs.

---

## 本地运行 · Getting Started

**前置要求：Node.js 18+ 与 npm。**

```bash
# 1. 进入项目目录
cd fullbloom

# 2. 安装依赖
npm install

# 3. 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 4. 构建生产版本（输出到 dist/）
npm run build
```

本地预览构建结果：

```bash
npm run preview
```

---

## 项目结构 · Project Structure

```
fullbloom/
├── src/
│   ├── main.tsx                    # 应用入口
│   ├── App.tsx                     # 步骤路由与页面切换
│   ├── types.ts                    # 全局类型定义
│   ├── index.css                   # 全局样式 / 字体 / 品牌色
│   ├── data/                       # 📁 数据配置层（改内容只需动这里）
│   │   ├── flowers.ts              #   13 种花材 + 5 色系配色
│   │   ├── drinks.ts               #   8 款饮品
│   │   └── studio.ts               #   座位 / 包装纸 / 丝带 / 贺卡 / 花束名称
│   ├── context/
│   │   └── ExperienceContext.tsx   # 统一体验状态 + localStorage 持久化
│   ├── components/
│   │   ├── FlowerSVG.tsx           # 13 种花材的统一风格 SVG 渲染器
│   │   ├── BouquetCanvas.tsx       # 动态花束组合引擎（核心）
│   │   ├── StoreIllustration.tsx   # 2.5D 店铺空间插画
│   │   ├── DrinkCup.tsx            # 饮品杯插画
│   │   ├── ProgressIndicator.tsx   # 顶部进度条
│   │   └── UI.tsx                  # 通用按钮 / 卡片组件
│   ├── pages/                      # 8 个体验页面
│   │   ├── WelcomePage.tsx
│   │   ├── StoreScene.tsx
│   │   ├── CoffeeBar.tsx
│   │   ├── SeatSelection.tsx
│   │   ├── FlowerMarket.tsx
│   │   ├── WrappingStation.tsx
│   │   ├── GreetingCardPage.tsx
│   │   └── FinalCreation.tsx
│   └── utils/
│       └── export.ts               # SVG → PNG 导出 / 分享卡片生成
├── .github/workflows/deploy.yml    # GitHub Pages 自动部署工作流
├── public/.nojekyll                # 避免 Pages 忽略构建文件
├── vite.config.ts                  # base: './' 兼容子路径部署
├── tailwind.config.js              # 品牌配色与字体
└── GitHub部署指南.md                # 中文分步部署教程
```

---

## 自定义配置 · Customization

所有内容都集中在 `src/data/` 下，**新增或修改内容无需改动组件**。

**增加花材** —— 编辑 `src/data/flowers.ts` 的 `FLOWERS` 数组，追加一条记录：

```ts
{ id: 'sunflower', nameCn: '向日葵', nameEn: 'Sunflower',
  category: 'focal', colors: ['yellow', 'orange'], shape: 'daisy' }
```

若使用已有 `shape`（如 `rose` / `daisy` / `spray`），无需改渲染器；新花形需在 `FlowerSVG.tsx` 中添加对应绘制分支。

**修改饮品 / 包装 / 丝带 / 贺卡 / 花束名称库** —— 分别编辑 `src/data/drinks.ts` 与 `src/data/studio.ts`。

**调整品牌配色** —— 修改 `tailwind.config.js` 与 `src/data/flowers.ts` 中的 `COLOR_PALETTES`。

---

## 部署上线 · Deployment

项目已配置好两种路线，详见 [`GitHub部署指南.md`](./GitHub部署指南.md)。核心步骤如下：

### 路线 A：GitHub Pages（当前采用）

1. 推送代码到 `main` 分支：

```bash
git add .
git commit -m "update site"
git push
```

2. 仓库 `Settings → Pages → Build and deployment → Source` 选择 **GitHub Actions**。
3. 工作流 `.github/workflows/deploy.yml` 会自动执行 `npm install` + `npm run build` 并发布 `dist/`。
4. 访问 `https://<用户名>.github.io/<仓库名>/`。

> 注意：生成 Personal Access Token 时需同时勾选 `repo` 和 `workflow` 权限，否则无法上传工作流文件。

### 路线 B：Vercel

用 GitHub 账号登录 vercel.com → Import 仓库 → Deploy，默认识别 Vite 项目，约 30 秒即可获得 `https://<项目名>.vercel.app`。

---

## 关于 Vibe Coding

本项目全程以 **Vibe Coding** 方式完成：开发者用自然语言描述完整需求（设计风格、页面流程、交互逻辑、技术约束），AI 据此拆解任务、编写代码、构建验证并协助部署。

整个协作过程记录了三轮迭代，详见 [`AI三轮迭代工作日志.md`](./AI三轮迭代工作日志.md)。

This entire project was built through **Vibe Coding**: the developer described the full vision in natural language — design style, user flow, interactions and technical constraints — and the AI broke down tasks, wrote code, verified builds and assisted with deployment. The three-iteration collaboration log is documented in [`AI三轮迭代工作日志.md`](./AI三轮迭代工作日志.md).

---

## 常见问题 · FAQ

**Q：刷新页面后我的创作还在吗？**
A：在。点击「SAVE MY CREATION」保存的作品及当前进行中的状态都存储在浏览器 localStorage 中。

**Q：下载的花束图片是预设的吗？**
A：不是。导出的是你当前实际制作的花束——包含所选花材、包装、丝带与贺卡，由 SVG 实时序列化生成。

**Q：为什么有些花材没有某种颜色？**
A：每种花材的可用颜色在 `flowers.ts` 中单独配置，模拟真实花材的自然色域。

**Q：网站有付款或价格吗？**
A：完全没有。FULLBLOOM 是体验型项目，不涉及任何交易。

---

## 许可 · License

本项目为虚拟品牌体验作品，仅用于学习与展示。
This project is a virtual-brand experience created for learning and demonstration purposes.

<div align="center">

**A little space to bloom.** 🌷

</div>
