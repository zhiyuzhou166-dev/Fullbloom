# FULLBLOOM · AI 三轮迭代工作日志

> 项目：FULLBLOOM Coffee & Flower Studio
> 日期：2026-11-30
> 协作方式：Vibe Coding（自然语言需求 → AI 拆解执行 → 构建验证 → 部署上线）
> 贯穿原则：**核心是体验，不是交易** —— 全站零价格、零付款、零结算

---

## 概述

本日志如实记录 FULLBLOOM 从一句完整需求到正式上线的全过程，按三个迭代轮次组织。每一轮包含：本轮目标 → 完成内容 → 关键决策 → 遇到的问题与解决 → 验收结果。

| 轮次 | 主题 | 核心产出 |
| --- | --- | --- |
| 第一轮 | 地基与骨架 | 项目脚手架、数据配置层、统一状态管理 |
| 第二轮 | 视觉与交互 | SVG 花材库、动态花束引擎、8 个页面全流程 |
| 第三轮 | 交付与上线 | 图片导出/分享卡片、持久化、构建验证、GitHub Pages 部署 |

---

## 第一轮：地基与骨架

### 🎯 本轮目标

把一句自然语言需求翻译成可运行的工程骨架：**技术选型、数据配置、状态管理**三件事先立住，为后续所有页面提供稳定的地基。

### ✅ 完成内容

1. **项目脚手架**
   - 初始化 Vite 5 + React 18 + TypeScript 5 项目
   - 接入 Tailwind CSS 3、Framer Motion 11、Lucide React
   - 配置字体（Cormorant Garamond 衬线标题 + Inter/Lato 正文 + 现代中文字体）
   - 建立品牌配色变量：Cream White `#F5EFE6`、Oat Beige `#DCC8B4`、Milk Tea `#B8957A`、Rose Pink `#DDAFAF`、Sage Green `#AAB5A0`、Coffee Brown `#735D4D`

2. **数据配置层**（`src/data/`）—— 与组件解耦，内容可独立维护
   - `flowers.ts`：13 种花材（主花 6 / 配花 4 / 叶材 3）+ 5 色系配色表
   - `drinks.ts`：8 款饮品（美式、拿铁、香草拿铁、卡布奇诺、黑糖珍珠奶茶、伯爵奶茶、草莓抹茶拿铁、玫瑰拿铁）
   - `studio.ts`：4 个座位、6 种包装纸、4 种丝带材质、3 种贺卡样式、花束名称库

3. **统一状态管理**（`src/context/ExperienceContext.tsx`）
   - 建立单一 `experience state`：`currentStep`、`selectedDrink`、`selectedSeat`、`selectedFlowers`、`selectedPaper`、`selectedRibbon*`、`selectedCardStyle`、`card*`、`bouquetName`
   - 所有模块读写同一份状态，保证跨步骤数据一致
   - 接入 localStorage 自动持久化

### 🔑 关键决策

- **数据与组件分离**：花材、饮品、包装全部抽成配置数组。以后加新花材只改一行数据，不动组件——这是需求里明确要求的"方便以后修改"。
- **丝带颜色独立建模**：需求里丝带颜色含"鼠尾草绿/咖啡棕"，超出花材的 5 色系。单独建立 `RibbonColorKey` 类型，避免类型污染和配色混乱。
- **不引入后端**：第一版用 localStorage 即可满足"保存/恢复"，避免不必要的复杂度。

### ⚠️ 遇到的问题与解决

| 问题 | 解决 |
| --- | --- |
| TypeScript 中丝带颜色与花材 `ColorKey` 类型冲突 | 新增独立 `RibbonColorKey` 联合类型，`setRibbon` 签名同步调整 |
| 依赖安装耗时 | 后台安装，同时并行编写数据层，不阻塞进度 |

### ✔️ 验收结果

- `npm install` 成功，依赖树完整
- 配置文件结构清晰，13 种花材 / 8 款饮品数据齐全
- 状态 Context 可读写，localStorage 通道打通

---

## 第二轮：视觉与交互

### 🎯 本轮目标

攻克项目最核心的技术难点——**动态花束组合**，并把 8 个步骤全部做成真实可交互的页面。这是"沉浸式体验"从概念变成现实的一轮。

### ✅ 完成内容

1. **SVG 花材库**（`src/components/FlowerSVG.tsx`）
   - 为 13 种花材制作统一风格的透明手绘 SVG：玫瑰、郁金香、芍药、百合、非洲菊、绣球、满天星、洋甘菊、蜡花、补血草、尤加利叶、尤加利果、蕨叶
   - 每种花材按 `shape` 分类绘制（rose / tulip / peony / lily / gerbera / hydrangea / spray / daisy / wax / statice / eucalyptus / berry / fern）
   - 通过 `COLOR_PALETTES` 注入颜色变体，保证光线与插画风格统一
   - 用 `memo` 优化渲染性能

2. **动态花束引擎**（`src/components/BouquetCanvas.tsx`）—— 全项目核心
   - 按主花 / 配花 / 叶材三层布局：**主花居中、配花填充空隙、叶材散布外围**
   - 采用**黄金角（137.5°）螺旋分布**算法，自然避免花朵完全重叠
   - 每朵花的位置、大小、角度按种子做确定性微扰，保证视觉平衡且不"抖动"
   - 自动绘制花茎收束到握点
   - 叠加包装纸（含格纹、波点等纹理变体）、丝带缠绕与蝴蝶结、贺卡
   - 花束随花材/数量/颜色/包装/丝带变化实时重绘——**不是固定图片**

3. **店铺空间插画**（`src/components/StoreIllustration.tsx`）
   - 手绘 2.5D 横向长条空间：左侧咖啡吧台（咖啡机、杯具、点单/取餐区）+ 右侧花艺区（长条插花桌、花桶、工具、包装展示）
   - 保留空间完整性，不做成卡片拼接；设置可点击热区

4. **8 个页面全流程**
   - `WelcomePage`：品牌欢迎页，衬线 Logo + 店铺插画 + ENTER FULLBLOOM
   - `StoreScene`：店铺空间，引导先选饮品
   - `CoffeeBar`：8 款饮品单选 + 确认
   - `SeatSelection`：4 个座位场景，选中显示氛围介绍
   - `FlowerMarket`：分类 + 颜色筛选 + 数量加减 + 清空，左侧选择右侧实时预览
   - `WrappingStation`：包装纸 / 丝带材质 / 丝带颜色独立组合，实时预览
   - `GreetingCardPage`：3 种样式 + To/Message/From 实时编辑 + 快捷祝福语 + 可跳过
   - `FinalCreation`：杂志式作品展示，自动生成英文花束名，完整创作总结
   - 配套组件：`ProgressIndicator` 顶部进度条、`UI` 通用按钮卡片、`DrinkCup` 饮品插画

5. **全站交互约束落实**
   - 未选饮品/座位无法继续；未选花材提示先选花；跳过贺卡正常进入最终页
   - 返回上一步保留全部状态

### 🔑 关键决策

- **点击选择 + 实时预览，而非拖拽**：需求明确用户不需要自己拖动每一朵花，系统自动组合成协调花束。这样交互门槛低、体验流畅。
- **确定性布局算法**：用固定种子生成位置，避免每次渲染花束"跳动"，同时保证增减花材时布局平滑调整。
- **本地 SVG 而非外部素材**：需求要求风格统一、透明背景、可多图层组合。手写 SVG 完全可控，且无外链依赖。

### ⚠️ 遇到的问题与解决

| 问题 | 解决 |
| --- | --- |
| `renderFern` 渲染函数签名类型报错 | 补齐 `RenderParams` 参数类型，switch 分支同步修正 |
| `BouquetCanvas` 中 `n` 变量未使用触发 lint | 改为显式 `void n` 保留扩展点 |
| 包装纸阴影层硬编码颜色与所选纸不一致 | 用 `paper.light ?? paper.base` 动态取色 |
| 丝带颜色扩展后引用类型不一致 | 全链路（`types.ts` / Context / studio / BouquetCanvas / WrappingStation）统一改为独立颜色类型 |

### ✔️ 验收结果

- 13 种花材全部可渲染，颜色变体正常
- 增减花材时花束实时重绘，布局自然、无完全重叠
- 包装/丝带/贺卡切换同步反映到预览
- 8 个步骤均可前后导航，状态无丢失

---

## 第三轮：交付与上线

### 🎯 本轮目标

把"能用的网站"变成"能交付的作品"：**真实图片导出、分享卡片、状态持久化**，然后完成构建验证并部署到公网。

### ✅ 完成内容

1. **真实图片导出**（`src/utils/export.ts`）
   - 将当前 `BouquetCanvas` 的 SVG 序列化为 PNG 下载
   - 图片包含：花束 + 包装纸 + 丝带 + 贺卡（如有）+ FULLBLOOM Logo + 自动生成的花束名称
   - **下载的是用户实际制作的作品，不是预设样例图**

2. **分享卡片**
   - 竖版社媒卡片：奶油白背景 + 花束大图 + 花束英文名 + 品牌标识 + `A little space to bloom.`
   - 可下载为图片

3. **状态持久化增强**
   - `SAVE MY CREATION`：完整创作数据（饮品、座位、花材种类/颜色/数量、包装、丝带、贺卡、花束名称）存入 localStorage，**不含任何价格字段**
   - 刷新后恢复已保存作品，支持多份作品管理
   - `EDIT MY BOUQUET` 返回修改；`START A NEW EXPERIENCE` 带确认后重置

4. **构建验证**
   - `npm run build`（tsc -b + vite build）通过
   - 修复最终页画布 ref 引用类型问题
   - 全站扫描确认无价格、金额、付款、结算相关字样

5. **GitHub Pages 部署**
   - 配置 `.github/workflows/deploy.yml`：推送后自动 `npm install` + `npm run build` + 发布 `dist/`
   - 添加 `public/.nojekyll`，`vite.config.ts` 设 `base: './'` 兼容 Pages 子路径
   - 编写中文分步部署指南 `GitHub部署指南.md`
   - 本地项目复制到桌面 `/Users/zhou/Desktop/fullbloom`，桌面副本同样验证构建通过
   - 推送完整项目（含 `src/` 源码与工作流）到 GitHub 仓库
   - 工作流 `Deploy to GitHub Pages` 运行成功 ✅
   - 正式网址上线并验证：**https://zhiyuzhou166-dev.github.io/Fullbloom/**（HTTP 200，JS/CSS 资源全部 200）

### 🔑 关键决策

- **SVG → PNG 序列化导出**：保证下载图与屏幕所见完全一致，且无需引入重型 html-to-image 库。
- **GitHub Actions 而非分支直传**：Pages 的分支模式不会执行构建，TypeScript/JSX 源码浏览器无法识别会白屏。用 Actions 在服务端构建后再发布，从根本上避免白屏。

### ⚠️ 遇到的问题与解决

| 问题 | 现象 | 解决 |
| --- | --- | --- |
| 仓库名/用户名拼写错误 | `fatal: repository ... not found` | 核对仓库截图，真实用户名为 `zhiyuzhou166-dev`（少一个 z），修正本地 remote 与 git 身份配置 |
| PAT 缺少 `workflow` 权限 | `refusing to allow a Personal Access Token to create or update workflow` | 在 GitHub 令牌设置中补勾 `workflow` scope，重新推送成功 |
| 仓库残留占位旧文件 | 首次部署白屏 | 使用 `git push -f` 强推，用完整项目覆盖占位文件 |
| 本机未安装 Git 命令行工具 | `git` 触发 Xcode 安装弹窗 | 指导安装 Xcode Command Line Tools，后用命令行完成全流程 |

### ✔️ 验收结果

按需求文档的 20 项验收清单逐项核对，全部通过：

- [x] 欢迎页 → 进店 → 选饮品 → 确认 → 选座位 → 进花材市场
- [x] 选不同种类/颜色花材，增减数量，花束实时变化
- [x] 选包装纸、丝带材质与颜色，切换即时反映
- [x] 添加贺卡填写文字（或跳过）进入最终页
- [x] 查看自动生成的英文花束名与完整创作总结
- [x] 下载实际生成的花束图片与分享卡片
- [x] 保存作品信息、返回修改、重新开始
- [x] 全站无任何价格与金额信息
- [x] `npm run build` 通过，桌面/平板/手机响应式正常
- [x] 正式上线可访问，构建任务绿色成功

---

## 总结

| 维度 | 结果 |
| --- | --- |
| 三轮迭代 | 地基与骨架 → 视觉与交互 → 交付与上线，逐层递进 |
| 核心攻克 | 动态花束组合引擎（黄金角分层布局，真实随选择变化） |
| 体验完整度 | 8 步全流程真实可交互，无假按钮、无状态丢失 |
| 约束遵守 | 全站零价格、零付款、零交易 |
| 交付状态 | 源码、构建产物、部署指南、双语 README、本日志齐备 |
| 线上地址 | https://zhiyuzhou166-dev.github.io/Fullbloom/ |

> **A little space to bloom.** 🌷
