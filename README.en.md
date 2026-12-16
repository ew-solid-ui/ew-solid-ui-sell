# ew-solid-ui-sell

English | [简体中文](./README.md)

A mobile food-ordering demo rebuilt from [vue-sell](https://github.com/ustbhuangyi/vue-sell) with **Solid.js + TypeScript + ew-solid-ui**. The UI, interactions and data shape follow the original project, while the component layer is replaced with ew-solid-ui components wherever possible.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Solid.js 1.9 |
| Language | TypeScript 5.9 |
| Build | Vite 6 + vite-plugin-solid |
| UI library | ew-solid-ui 0.0.13-beta.3 |
| Package manager | pnpm |

Styles are split in two layers: `ew-solid-ui/styles.css` ships component base styles and design tokens, while `src/styles/app.css` holds business layout and visual restoration (colors, font sizes, spacing, mobile adaptation).

## Features

- **Goods page**: two-way linkage between the category menu on the left and the product list on the right. The active group is highlighted while scrolling, and clicking a category scrolls smoothly to that group. Each group shows a count bubble.
- **Quantity control**: add or remove items; the minus button is hidden at count 0. Adding an item triggers a small ball flying into the cart.
- **Cart**: a persistent bottom bar shows total price, delivery fee and the minimum order threshold. With items in the cart, a drawer opens for per-item quantity changes, clearing the cart (with a confirm dialog) and checkout (with a payment dialog).
- **Food detail**: a full-screen drawer from the right shows the product image, price, sales, positive rating percentage, product info and a review list. Reviews can be filtered by All / Recommended / Disliked and limited to those with text.
- **Ratings page**: overview of the seller score, service score, food score and delivery time, plus a filterable review list with recommended-dish tags.
- **Seller page**: seller info, a grid of minimum order / delivery fee / delivery time, bulletin and promotions, discounts, photo gallery and seller info list. The favorite state is persisted to localStorage via `useStorage`.
- **Top tabs**: the goods / ratings / seller panels stay mounted through `Tabs` `keepAlive`, so scroll positions and inner state survive tab switches.

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:5183
pnpm build    # tsc --noEmit && vite build
pnpm preview  # preview the production build
```

Requires Node.js 18+. The dev port is fixed to 5183 (`strictPort`).

## Project structure

```
src
├── App.tsx                 # Root layout: header + three-panel Tabs (keepAlive)
├── index.tsx               # Entry: mounts styles and the root component
├── components
│   ├── SellerHeader.tsx    # Seller header (clickable to open seller detail)
│   ├── SellerDetail.tsx    # Seller detail drawer
│   ├── ShopCart.tsx        # Bottom checkout bar + cart drawer + clear/pay dialogs
│   ├── CartControl.tsx     # Quantity stepper
│   ├── StarRate.tsx        # Read-only star rating (wraps Rate)
│   ├── RatingSelect.tsx    # Review filters (ChipGroup + Checkbox)
│   ├── Bubble.tsx          # Count bubble (wraps Badge)
│   └── SupportIcon.tsx     # Seller support type icons
├── pages
│   ├── Goods.tsx           # Goods page
│   ├── Ratings.tsx         # Ratings page
│   ├── Seller.tsx          # Seller page
│   └── FoodDetail.tsx      # Food detail drawer
├── store/shop.ts           # Goods and cart state built on solid-js/store
├── utils
│   ├── ball.ts             # Fly-to-cart animation
│   └── format.ts           # Price and time formatting
├── data/data.json          # Seller / goods / ratings data
├── styles/app.css          # Business styles
└── types.ts                # Data types
```

## ew-solid-ui usage

- **Layout**: `Layout`, `LayoutHeader`, `LayoutContent`, `LayoutFooter`, `Flex`
- **Navigation and lists**: `Tabs` (`keepAlive`), `Menu`, `List` / `List.Item`
- **Data display**: `Title`, `Text`, `Paragraph`, `Divider`, `Tag`, `Avatar`, `Badge`, `EWImage`, `Rate`, `Empty`
- **Interaction**: `Button`, `Icon`, `Checkbox`, `ChipGroup`, `Drawer`, `Modal`
- **Headless**: `useStorage` from `ew-solid-ui/headless` (favorite persistence)
- **Utilities**: `create` / `$` / `getRect` / `setStyle` / `canUseDOM` from `@ew-color-picker/utils`, used by the fly-to-cart animation

On-demand entry points:

```ts
import { Button, Flex, Tabs } from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { useStorage } from 'ew-solid-ui/headless';
```

## Notes

- The dependency is pinned to `ew-solid-ui@0.0.13-beta.3`; its `latest` dist-tag is still `0.0.12`, so expect API changes while it stays in beta.
- `LayoutHeader` with `bare` only removes height, padding, border and background; the flex row stays. The seller header therefore overrides `display: block` in business CSS.
- A few scroll containers, interactive cards and positioned decoration layers still use native `div` elements because they need `ref` / `onScroll` / absolute positioning.
- All data comes from `src/data/data.json`; there is no backend dependency.

## References

- Original project: [ustbhuangyi/vue-sell](https://github.com/ustbhuangyi/vue-sell)
- Component library: ew-solid-ui