import { createSignal, For, Show } from 'solid-js';
import { EWImage, Flex, Menu, Text, Title } from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { goods } from '../store/shop';
import type { Food } from '../types';
import Bubble from '../components/Bubble';
import CartControl from '../components/CartControl';
import ShopCart from '../components/ShopCart';
import SupportIcon from '../components/SupportIcon';
import FoodDetail from './FoodDetail';

export default function Goods() {
  const [activeIndex, setActiveIndex] = createSignal(0);
  const [selectedFood, setSelectedFood] = createSignal<Food | null>(null);
  const groupElements: HTMLElement[] = [];
  let listRef: HTMLDivElement | undefined;
  let spyLock = 0;

  const scrollToGroup = (index: number) => {
    setActiveIndex(index);
    window.clearTimeout(spyLock);
    spyLock = window.setTimeout(() => {
      spyLock = 0;
    }, 650);
    const element = groupElements[index];
    listRef?.scrollTo({ top: element?.offsetTop ?? 0, behavior: 'smooth' });
  };

  const syncNav = () => {
    if (!listRef || spyLock) return;
    const scrollTop = listRef.scrollTop + 16;
    let current = 0;
    groupElements.forEach((element, index) => {
      if (element && element.offsetTop <= scrollTop) current = index;
    });
    setActiveIndex(current);
  };

  const groupCount = (index: number) => goods[index].foods.reduce((sum, food) => sum + food.count, 0);

  const menuItems = goods.map((group, index) => ({
    key: String(index),
    label: (
      <>
        <span class="goods-nav__label">
          <Show when={group.type >= 1}>
            <SupportIcon type={group.type} size={12} />
          </Show>
          <Text class="goods-nav__name">{group.name}</Text>
        </span>
        <Show when={groupCount(index) > 0}>
          <Bubble class="goods-nav__bubble" count={groupCount(index)} />
        </Show>
      </>
    ),
  }));

  return (
    <Flex class="goods" vertical>
      <Flex class="goods__body">
        <Menu
          class="goods-nav"
          items={menuItems}
          selectedKey={String(activeIndex())}
          onSelect={(key) => scrollToGroup(Number(key))}
        />

        <Flex class="goods-list" vertical ref={listRef} onScroll={syncNav}>
          <For each={goods}>
            {(group, groupIndex) => (
              <section class="goods-group" ref={(element) => (groupElements[groupIndex()] = element)}>
                <Title level={2} class="goods-group__title">{group.name}</Title>
                <List
                  class="goods-group__foods"
                  dataSource={group.foods}
                  renderItem={(food) => (
                    <List.Item>
                      <Flex
                        class="food-item"
                        role="button"
                        tabindex="0"
                        onClick={() => setSelectedFood(food)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            setSelectedFood(food);
                          }
                        }}
                      >
                        <EWImage
                          class="food-item__icon"
                          src={food.icon}
                          width={57}
                          height={57}
                          fit="cover"
                          radius="4px"
                          preview={false}
                        />
                        <Flex class="food-item__content" vertical>
                          <Title level={3} class="food-item__name">{food.name}</Title>
                          <Text class="food-item__desc" type="secondary">{food.description}</Text>
                          <Flex class="food-item__extra">
                            <Text class="food-item__extra-item" type="secondary">
                              月售{food.sellCount}份
                            </Text>
                            <Text class="food-item__extra-item" type="secondary">
                              好评率{food.rating}%
                            </Text>
                          </Flex>
                          <Flex class="food-item__price" align="baseline">
                            <Text class="food-item__now" type="danger">￥{food.price}</Text>
                            <Show when={food.oldPrice}>
                              <Text class="food-item__old" type="secondary" delete>
                                ￥{food.oldPrice}
                              </Text>
                            </Show>
                          </Flex>
                          <Flex class="food-item__cart">
                            <CartControl food={food} />
                          </Flex>
                        </Flex>
                      </Flex>
                    </List.Item>
                  )}
                />
              </section>
            )}
          </For>
        </Flex>
      </Flex>

      <ShopCart />
      <FoodDetail
        food={selectedFood()}
        open={selectedFood() !== null}
        onClose={() => setSelectedFood(null)}
      />
    </Flex>
  );
}