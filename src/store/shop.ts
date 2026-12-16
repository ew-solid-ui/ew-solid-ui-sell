import { createStore, produce } from 'solid-js/store';
import raw from '../data/data.json';
import type { Food, GoodsGroup, Rating, Seller, ShopData } from '../types';
import { flyBall } from '../utils/ball';

const data = raw as unknown as ShopData;

export const seller: Seller = data.seller;
export const ratings: Rating[] = data.ratings;

const initialGoods: GoodsGroup[] = data.goods.map((group) => ({
  ...group,
  foods: group.foods.map((food) => ({ ...food, count: 0 })),
}));

const [goods, setGoods] = createStore<GoodsGroup[]>(initialGoods);
export { goods };

function locate(food: Food): readonly [number, number] | null {
  for (let groupIndex = 0; groupIndex < goods.length; groupIndex += 1) {
    const foodIndex = goods[groupIndex].foods.findIndex((item) => item === food);
    if (foodIndex > -1) return [groupIndex, foodIndex] as const;
  }
  // 兜底：外部若传入普通对象，则按名称匹配
  for (let groupIndex = 0; groupIndex < goods.length; groupIndex += 1) {
    const foodIndex = goods[groupIndex].foods.findIndex((item) => item.name === food.name);
    if (foodIndex > -1) return [groupIndex, foodIndex] as const;
  }
  return null;
}

export function addFood(food: Food, target?: HTMLElement): void {
  const location = locate(food);
  if (!location) return;
  setGoods(location[0], 'foods', location[1], 'count', (count) => (count ?? 0) + 1);
  if (target) flyBall(target);
}

export function removeFood(food: Food): void {
  const location = locate(food);
  if (!location) return;
  setGoods(location[0], 'foods', location[1], 'count', (count) => Math.max((count ?? 0) - 1, 0));
}

export function clearCart(): void {
  setGoods(
    produce((groups) => {
      groups.forEach((group) => {
        group.foods.forEach((food) => {
          food.count = 0;
        });
      });
    }),
  );
}

export const selectedFoods = (): Food[] => goods.flatMap((group) => group.foods.filter((food) => food.count > 0));

export const totalCount = (): number => selectedFoods().reduce((sum, food) => sum + food.count, 0);

export const totalPrice = (): number => selectedFoods().reduce((sum, food) => sum + food.count * food.price, 0);