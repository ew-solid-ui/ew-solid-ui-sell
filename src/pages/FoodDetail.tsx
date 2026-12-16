import { createSignal, Show } from 'solid-js';
import {
  Avatar,
  Button,
  Divider,
  Drawer,
  Empty,
  EWImage,
  Flex,
  Icon,
  Paragraph,
  Text,
  Title,
} from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { addFood } from '../store/shop';
import type { Food } from '../types';
import { formatTime } from '../utils/format';
import CartControl from '../components/CartControl';
import RatingSelect from '../components/RatingSelect';

interface FoodDetailProps {
  food: Food | null;
  open: boolean;
  onClose: () => void;
}

export default function FoodDetail(props: FoodDetailProps) {
  const [selectType, setSelectType] = createSignal(2);
  const [onlyContent, setOnlyContent] = createSignal(true);

  const ratings = () => props.food?.ratings ?? [];
  const visibleRatings = () =>
    ratings().filter(
      (rating) =>
        (!onlyContent() || rating.text) &&
        (selectType() === 2 || rating.rateType === selectType()),
    );

  return (
    <Drawer
      open={props.open}
      placement="right"
      size="100%"
      showClose={false}
      onClose={props.onClose}
      class="food-detail"
    >
      <Show when={props.food}>
        {(food) => (
          <div class="food-detail__content">
            <div class="food-detail__hero">
              <EWImage
                class="food-detail__hero-image"
                src={food().image}
                width="100%"
                height="100%"
                fit="cover"
              />
              <Button
                variant="ghost"
                shape="circle"
                iconOnly
                aria-label="返回"
                class="food-detail__back"
                onClick={props.onClose}
              >
                <Icon name="arrow-left" size={20} />
              </Button>
            </div>

            <Flex class="food-detail__head" vertical>
              <Title level={1} class="food-detail__name">{food().name}</Title>
              <Flex class="food-detail__meta">
                <Text class="food-detail__meta-item" type="secondary">
                  月售{food().sellCount}份
                </Text>
                <Text class="food-detail__meta-item" type="secondary">
                  好评率{food().rating}%
                </Text>
              </Flex>
              <Flex class="food-detail__price" align="baseline">
                <Text class="food-detail__now" type="danger">￥{food().price}</Text>
                <Show when={food().oldPrice}>
                  <Text class="food-detail__old" type="secondary" delete>
                    ￥{food().oldPrice}
                  </Text>
                </Show>
              </Flex>
              <Flex class="food-detail__actions">
                <Show
                  when={food().count > 0}
                  fallback={
                    <Button
                      variant="primary"
                      class="food-detail__buy"
                      onClick={(event) => addFood(food(), event.currentTarget as HTMLElement)}
                    >
                      加入购物车
                    </Button>
                  }
                >
                  <CartControl food={food()} />
                </Show>
              </Flex>
            </Flex>

            <Show when={food().info}>
              <Divider />
              <section class="food-detail__section">
                <Title level={2} class="food-detail__section-title">商品信息</Title>
                <Paragraph class="food-detail__info">{food().info}</Paragraph>
              </section>
            </Show>

            <Divider />
            <section class="food-detail__section">
              <Title level={2} class="food-detail__section-title">商品评价</Title>
              <RatingSelect
                ratings={ratings()}
                selectType={selectType()}
                onlyContent={onlyContent()}
                desc={{ all: '全部', positive: '推荐', negative: '吐槽' }}
                onSelect={setSelectType}
                onToggle={setOnlyContent}
              />
              <List
                class="food-ratings"
                dataSource={visibleRatings()}
                empty={<Empty size="sm" description="暂无评价" />}
                renderItem={(rating) => (
                  <List.Item class="food-rating">
                    <Flex class="food-rating__user">
                      <Text class="food-rating__username" type="secondary">
                        {rating.username}
                      </Text>
                      <Avatar
                        src={rating.avatar}
                        size={18}
                        shape="circle"
                        text={rating.username.slice(0, 1)}
                      />
                    </Flex>
                    <Text class="food-rating__time" type="secondary">
                      {formatTime(rating.rateTime)}
                    </Text>
                    <Text class="food-rating__text">
                      <Icon
                        class="food-rating__icon"
                        name={rating.rateType === 0 ? 'success' : 'error'}
                        size={14}
                      />
                      {rating.text || '此用户没有填写评价'}
                    </Text>
                  </List.Item>
                )}
              />
            </section>
          </div>
        )}
      </Show>
    </Drawer>
  );
}