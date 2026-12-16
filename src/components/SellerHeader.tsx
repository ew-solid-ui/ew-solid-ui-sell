import { createSignal, Show } from 'solid-js';
import { Avatar, EWImage, Flex, Icon, LayoutHeader, Text, Title } from 'ew-solid-ui';
import { seller } from '../store/shop';
import { asset } from '../utils/asset';
import SellerDetail from './SellerDetail';
import SupportIcon from './SupportIcon';

export default function SellerHeader() {
  const [detailOpen, setDetailOpen] = createSignal(false);
  const firstSupport = () => seller.supports[0];

  const openDetail = () => setDetailOpen(true);

  return (
    <>
      <LayoutHeader
        class="seller-header"
        bare
        role="button"
        tabindex="0"
        aria-label="查看商家详情"
        onClick={openDetail}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openDetail();
          }
        }}
      >
        <Flex class="seller-header__main">
          <Avatar
            class="seller-header__avatar"
            src={seller.avatar}
            size={64}
            shape="square"
            text={seller.name.slice(0, 1)}
          />
          <Flex class="seller-header__content" vertical>
            <Flex class="seller-header__title">
              <EWImage
                class="seller-header__brand"
                src={asset('/assets/brand@3x.png')}
                alt=""
                width={30}
                height={18}
                plain
              />
              <Title level={1} class="seller-header__title-text">{seller.name}</Title>
            </Flex>
            <Text class="seller-header__desc">
              {seller.description}/{seller.deliveryTime}分钟送达
            </Text>
            <Show when={firstSupport()}>
              {(support) => (
                <Flex class="seller-header__support">
                  <SupportIcon type={support().type} size={12} />
                  <Text class="seller-header__support-text">{support().description}</Text>
                </Flex>
              )}
            </Show>
          </Flex>
          <Flex class="seller-header__count">
            <Text class="seller-header__count-text">{seller.supports.length}个</Text>
            <Icon name="chevron-right" size={14} />
          </Flex>
        </Flex>
        <Flex class="seller-header__bulletin">
          <EWImage
            class="seller-header__bulletin-icon"
            src={asset('/assets/bulletin@3x.png')}
            alt=""
            width={22}
            height={12}
            plain
          />
          <Text class="seller-header__bulletin-text" ellipsis>
            {seller.bulletin}
          </Text>
          <Icon name="chevron-right" size={14} />
        </Flex>
        <EWImage class="seller-header__bg" src={seller.avatar} alt="" fit="cover" plain />
      </LayoutHeader>
      <SellerDetail open={detailOpen()} onClose={() => setDetailOpen(false)} />
    </>
  );
}