import { For, Show } from 'solid-js';
import { Button, Divider, EWImage, Flex, Icon, Paragraph, Text, Title } from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { useStorage } from 'ew-solid-ui/headless';
import { seller } from '../store/shop';
import StarRate from '../components/StarRate';
import SupportIcon from '../components/SupportIcon';

export default function Seller() {
  const favorite = useStorage(`ew-solid-ui-sell:favorite:${seller.name}`, false);

  const remarks = [
    { label: '起送价', value: seller.minPrice, unit: '元' },
    { label: '商家配送', value: seller.deliveryPrice, unit: '元' },
    { label: '平均配送时间', value: seller.deliveryTime, unit: '分钟' },
  ];

  return (
    <div class="seller-page">
      <section class="seller-overview">
        <Title level={1} class="seller-overview__title">{seller.name}</Title>
        <Flex class="seller-overview__desc">
          <StarRate score={seller.score} size={15} />
          <Text class="seller-overview__count">({seller.ratingCount})</Text>
          <Text class="seller-overview__count">月售{seller.sellCount}单</Text>
        </Flex>
        <List
          class="seller-overview__remark"
          dataSource={remarks}
          split={false}
          grid={{ column: 3, gutter: 0 }}
          renderItem={(remark) => (
            <List.Item class="seller-overview__remark-item">
              <Text class="seller-overview__remark-label">{remark.label}</Text>
              <Text class="seller-overview__remark-value" strong>{remark.value}</Text>
              <Text class="seller-overview__remark-unit">{remark.unit}</Text>
            </List.Item>
          )}
        />
        <Button
          variant="plain"
          class="seller-overview__favorite"
          classList={{ 'seller-overview__favorite--active': favorite.value() }}
          onClick={() => favorite.setValue((value) => !value)}
        >
          <Icon name="heart" size={22} />
          <Text class="seller-overview__favorite-text">
            {favorite.value() ? '已收藏' : '收藏'}
          </Text>
        </Button>
      </section>

      <Divider />

      <section class="seller-section">
        <Title level={2} class="seller-section__title">公告与活动</Title>
        <Paragraph class="seller-section__bulletin" type="danger">
          {seller.bulletin}
        </Paragraph>
        <List
          class="seller-supports"
          dataSource={seller.supports}
          renderItem={(support) => (
            <List.Item>
              <SupportIcon type={support.type} size={16} />
              <Text class="seller-supports__text">{support.description}</Text>
            </List.Item>
          )}
        />
      </section>

      <Divider />

      <section class="seller-section">
        <Title level={2} class="seller-section__title">商家实景</Title>
        <Flex class="seller-pics">
          <For each={seller.pics}>
            {(pic, index) => (
              <EWImage
                class="seller-pics__item"
                src={pic}
                width={120}
                height={90}
                fit="cover"
                radius="4px"
                previewImgs={seller.pics}
                previewIndex={index()}
              />
            )}
          </For>
        </Flex>
      </section>

      <Divider />

      <section class="seller-section seller-section--info">
        <Title level={2} class="seller-section__title">商家信息</Title>
        <Show when={seller.infos.length > 0}>
          <List
            class="seller-infos"
            dataSource={seller.infos}
            renderItem={(info) => (
              <List.Item>
                <Text>{info}</Text>
              </List.Item>
            )}
          />
        </Show>
      </section>
    </div>
  );
}