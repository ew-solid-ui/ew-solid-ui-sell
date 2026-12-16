# ew-solid-ui-sell

[English](./README.en.md) | 简体中文

用 **Solid.js + TypeScript + ew-solid-ui** 重构 [vue-sell](https://github.com/ustbhuangyi/vue-sell) 的移动端外卖点餐示例。界面、交互与数据结构对齐原项目，组件层尽量替换为 ew-solid-ui 的现成组件。

## 技术栈

| 分类 | 选型 |
| --- | --- |
| 框架 | Solid.js 1.9 |
| 语言 | TypeScript 5.9 |
| 构建 | Vite 6 + vite-plugin-solid |
| UI 组件库 | ew-solid-ui 0.0.13-beta.3 |
| 包管理 | pnpm |

样式分两层：`ew-solid-ui/styles.css` 提供组件基础样式与设计变量，`src/styles/app.css` 负责业务布局与视觉还原（颜色、字号、间距、移动端适配）。

## 功能

- **商品页**：左侧分类导航与右侧商品列表双向联动，滚动时高亮当前分组，点击分类平滑滚动到对应分组；每个分组展示角标数量气泡。
- **商品加减**：支持加购 / 减购，数量为 0 时隐藏减号；加购时触发飞入购物车的小球动画。
- **购物车**：底部常驻结算栏展示总价、配送费与起送门槛；有商品时可展开抽屉，支持逐项增减、清空（二次确认弹层）与去结算（支付弹层）。
- **商品详情**：右侧全屏抽屉展示商品图、价格、销量、好评率、商品信息与评价列表，评价支持按「全部 / 推荐 / 吐槽」筛选与「只看有内容的评价」开关。
- **评论页**：商家综合评分、服务态度、商品评分、送达时间概览，以及支持筛选的评论列表，含推荐菜品标签。
- **商家页**：商家信息、起送价 / 配送费 / 配送时间栅格、公告与活动、优惠信息、商家实景图集、商家信息列表；收藏状态通过 `useStorage` 持久化到 localStorage。
- **顶部分类**：商品 / 评论 / 商家三个面板常驻挂载（`Tabs` 的 `keepAlive`），切换时保留各页滚动位置与内部状态。

## 快速开始

```bash
pnpm install
pnpm dev      # http://localhost:5183
pnpm build    # tsc --noEmit && vite build
pnpm preview  # 预览构建产物
```

要求 Node.js 18+；开发端口固定为 5183（`strictPort`）。

## 目录结构

```
src
├── App.tsx                 # 根布局：页头 + 三面板 Tabs（keepAlive）
├── index.tsx               # 入口，挂载样式与根组件
├── components
│   ├── SellerHeader.tsx    # 商家页头（可点击打开商家详情）
│   ├── SellerDetail.tsx    # 商家详情抽屉
│   ├── ShopCart.tsx        # 底部结算栏 + 购物车抽屉 + 清空/支付弹层
│   ├── CartControl.tsx     # 商品加减控件
│   ├── StarRate.tsx        # 只读星级（封装 Rate）
│   ├── RatingSelect.tsx    # 评价筛选（ChipGroup + Checkbox）
│   ├── Bubble.tsx          # 数量气泡（封装 Badge）
│   └── SupportIcon.tsx     # 商家支持类型图标
├── pages
│   ├── Goods.tsx           # 商品页
│   ├── Ratings.tsx         # 评论页
│   ├── Seller.tsx          # 商家页
│   └── FoodDetail.tsx      # 商品详情抽屉
├── store/shop.ts           # 基于 solid-js/store 的商品与购物车状态
├── utils
│   ├── ball.ts             # 加购飞球动画
│   └── format.ts           # 价格与时间格式化
├── data/data.json          # 商家 / 商品 / 评论数据
├── styles/app.css          # 业务样式
└── types.ts                # 数据类型定义
```

## ew-solid-ui 使用情况

- **布局**：`Layout`、`LayoutHeader`、`LayoutContent`、`LayoutFooter`、`Flex`
- **导航与列表**：`Tabs`（`keepAlive`）、`Menu`、`List` / `List.Item`
- **数据展示**：`Title`、`Text`、`Paragraph`、`Divider`、`Tag`、`Avatar`、`Badge`、`EWImage`、`Rate`、`Empty`
- **交互控件**：`Button`、`Icon`、`Checkbox`、`ChipGroup`、`Drawer`、`Modal`
- **Headless**：`ew-solid-ui/headless` 的 `useStorage`（收藏持久化）
- **工具函数**：`@ew-color-picker/utils` 的 `create` / `$` / `getRect` / `setStyle` / `canUseDOM`，用于飞球动画

按需入口示例：

```ts
import { Button, Flex, Tabs } from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { useStorage } from 'ew-solid-ui/headless';
```

## 说明

- 依赖锁定在 `ew-solid-ui@0.0.13-beta.3`，其 `latest` 标签仍为 `0.0.12`；升级时注意 beta 版本可能继续调整 API。
- `LayoutHeader` 的 `bare` 只清除高度、内边距、边框与背景，仍保留 flex 横排，因此商家页头在业务样式里以 `display: block` 覆盖。
- 少数滚动容器、可交互卡片与定位装饰层仍使用原生 `div`，因为需要 `ref` / `onScroll` / 绝对定位等能力。
- 数据来自 `src/data/data.json`，静态本地数据，无后端依赖。

## 参考

- 原项目：[ustbhuangyi/vue-sell](https://github.com/ustbhuangyi/vue-sell)
- 组件库：ew-solid-ui