import { Show } from 'solid-js';
import { Button, Flex, Icon, Text } from 'ew-solid-ui';
import { addFood, removeFood } from '../store/shop';
import type { Food } from '../types';

interface CartControlProps {
  food: Food;
}

export default function CartControl(props: CartControlProps) {
  return (
    <Flex class="cart-control">
      <Show when={props.food.count > 0}>
        <Button
          variant="plain"
          shape="circle"
          iconOnly
          aria-label={`减少${props.food.name}`}
          class="cart-control__btn cart-control__btn--minus"
          onClick={(event) => {
            event.stopPropagation();
            removeFood(props.food);
          }}
        >
          <Icon name="minus" size={14} />
        </Button>
        <Text class="cart-control__count">{props.food.count}</Text>
      </Show>
      <Button
        variant="plain"
        shape="circle"
        iconOnly
        aria-label={`增加${props.food.name}`}
        class="cart-control__btn cart-control__btn--plus"
        onClick={(event) => {
          event.stopPropagation();
          addFood(props.food, event.currentTarget as HTMLElement);
        }}
      >
        <Icon name="plus" size={14} />
      </Button>
    </Flex>
  );
}