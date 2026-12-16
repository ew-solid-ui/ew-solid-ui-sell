import { createSignal, For, Show } from 'solid-js';
import { Avatar, Divider, Empty, Flex, Paragraph, Tag, Text } from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { ratings, seller } from '../store/shop';
import { formatTime } from '../utils/format';
import RatingSelect from '../components/RatingSelect';
import StarRate from '../components/StarRate';

export default function Ratings() {
  const [selectType, setSelectType] = createSignal(2);
  const [onlyContent, setOnlyContent] = createSignal(true);

  const visibleRatings = () =>
    ratings.filter(
      (rating) =>
        (!onlyContent() || rating.text) &&
        (selectType() === 2 || rating.rateType === selectType()),
    );

  return (
    <div class="ratings-page">
      <Flex class="ratings-overview">
        <Flex class="ratings-overview__score" vertical align="center">
          <Text class="ratings-overview__score-value" strong>{seller.score}</Text>
          <Text class="ratings-overview__score-label">综合评分</Text>
          <Text class="ratings-overview__rank">高于周边商家{seller.rankRate}%</Text>
        </Flex>
        <Flex class="ratings-overview__detail" vertical>
          <Flex class="ratings-overview__row">
            <Text class="ratings-overview__label">服务态度</Text>
            <StarRate score={seller.serviceScore} size={15} />
            <Text class="ratings-overview__value">{seller.serviceScore}</Text>
          </Flex>
          <Flex class="ratings-overview__row">
            <Text class="ratings-overview__label">商品评分</Text>
            <StarRate score={seller.foodScore} size={15} />
            <Text class="ratings-overview__value">{seller.foodScore}</Text>
          </Flex>
          <Flex class="ratings-overview__row">
            <Text class="ratings-overview__label">送达时间</Text>
            <Text class="ratings-overview__delivery">{seller.deliveryTime}分钟</Text>
          </Flex>
        </Flex>
      </Flex>

      <Divider />
      <RatingSelect
        ratings={ratings}
        selectType={selectType()}
        onlyContent={onlyContent()}
        onSelect={setSelectType}
        onToggle={setOnlyContent}
      />

      <List
        class="rating-list"
        dataSource={visibleRatings()}
        empty={<Empty description="暂无符合条件的评价" />}
        renderItem={(rating) => (
          <List.Item class="rating-item">
            <Avatar
              class="rating-item__avatar"
              src={rating.avatar}
              size={28}
              shape="circle"
              text={rating.username.slice(0, 1)}
            />
            <Flex class="rating-item__content" vertical>
              <Flex class="rating-item__head">
                <Text class="rating-item__name">{rating.username}</Text>
                <Text class="rating-item__time" type="secondary">
                  {formatTime(rating.rateTime)}
                </Text>
              </Flex>
              <Flex class="rating-item__star">
                <StarRate score={rating.score} size={11} />
                <Show when={rating.deliveryTime}>
                  <Text class="rating-item__delivery" type="secondary">
                    {rating.deliveryTime}分钟送达
                  </Text>
                </Show>
              </Flex>
              <Paragraph class="rating-item__text">
                {rating.text || '此用户没有填写评价'}
              </Paragraph>
              <Show when={rating.recommend?.length}>
                <Flex class="rating-item__recommend" wrap>
                  <For each={rating.recommend}>
                    {(item) => (
                      <Tag size="sm" variant="outlined">
                        {item}
                      </Tag>
                    )}
                  </For>
                </Flex>
              </Show>
            </Flex>
          </List.Item>
        )}
      />
    </div>
  );
}