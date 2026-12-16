import { Button, Divider, Drawer, Flex, Icon, List, Paragraph, Text, Title } from 'ew-solid-ui';
import { seller } from '../store/shop';
import StarRate from './StarRate';
import SupportIcon from './SupportIcon';

interface SellerDetailProps {
  open: boolean;
  onClose: () => void;
}

export default function SellerDetail(props: SellerDetailProps) {
  return (
    <Drawer
      open={props.open}
      placement="top"
      size="100%"
      showClose={false}
      closeOnMask
      onClose={props.onClose}
      class="seller-detail"
    >
      <Flex class="seller-detail__main" vertical>
        <Title level={1} class="seller-detail__name">{seller.name}</Title>
        <Flex class="seller-detail__star" justify="center">
          <StarRate score={seller.score} size={22} />
        </Flex>

        <Divider class="seller-detail__divider" label="优惠信息" />
        <List
          class="seller-detail__supports"
          dataSource={seller.supports}
          split={false}
          renderItem={(support) => (
            <List.Item class="seller-detail__support">
              <SupportIcon type={support.type} size={16} />
              <Text class="seller-detail__support-text">{support.description}</Text>
            </List.Item>
          )}
        />

        <Divider class="seller-detail__divider" label="商家公告" />
        <Paragraph class="seller-detail__bulletin">{seller.bulletin}</Paragraph>

        <Button
          variant="ghost"
          shape="circle"
          iconOnly
          aria-label="关闭商家详情"
          class="seller-detail__close"
          onClick={props.onClose}
        >
          <Icon name="close" size={22} />
        </Button>
      </Flex>
    </Drawer>
  );
}