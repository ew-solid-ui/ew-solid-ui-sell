import { createEffect, createSignal, Show } from 'solid-js';
import { Button, Drawer, Empty, Flex, Icon, LayoutFooter, Modal, Paragraph, Text } from 'ew-solid-ui';
import { List } from 'ew-solid-ui/components/list';
import { clearCart, selectedFoods, seller, totalCount, totalPrice } from '../store/shop';
import { formatPrice } from '../utils/format';
import Bubble from './Bubble';
import CartControl from './CartControl';

export default function ShopCart() {
  const [open, setOpen] = createSignal(false);
  const [confirmOpen, setConfirmOpen] = createSignal(false);
  const [payOpen, setPayOpen] = createSignal(false);

  const canPay = () => totalCount() > 0 && totalPrice() >= seller.minPrice;

  const payDesc = () => {
    if (totalPrice() === 0) return `￥${seller.minPrice}元起送`;
    if (totalPrice() < seller.minPrice) return `还差￥${formatPrice(seller.minPrice - totalPrice())}元起送`;
    return '去结算';
  };

  const toggleCart = () => {
    if (totalCount() === 0) return;
    setOpen((value) => !value);
  };

  const handlePay = () => {
    if (!canPay()) return;
    setOpen(false);
    setPayOpen(true);
  };

  createEffect(() => {
    if (totalCount() === 0) setOpen(false);
  });

  return (
    <>
      <LayoutFooter class="shop-cart" bare onClick={toggleCart}>
      <Flex class="shop-cart__content">
        <Flex class="shop-cart__left">
          <Flex class="shop-cart__logo-wrap">
            <Flex
              class="shop-cart__logo"
              align="center"
              justify="center"
              classList={{ 'shop-cart__logo--active': totalCount() > 0 }}
            >
              <Icon name="shopping-cart" size={22} />
            </Flex>
            <Show when={totalCount() > 0}>
              <Bubble class="shop-cart__bubble" count={totalCount()} />
            </Show>
          </Flex>
          <Text
            class={`shop-cart__price${totalPrice() > 0 ? ' shop-cart__price--active' : ''}`}
          >
            ￥{formatPrice(totalPrice())}
          </Text>
          <Text class="shop-cart__desc">另需配送费￥{seller.deliveryPrice}元</Text>
        </Flex>
        <Button
          variant="plain"
          class={`shop-cart__pay${canPay() ? ' shop-cart__pay--enough' : ''}`}
          disabled={!canPay()}
          onClick={(event) => {
            event.stopPropagation();
            handlePay();
          }}
        >
          {payDesc()}
        </Button>
      </Flex>
      </LayoutFooter>

      <Drawer
        open={open()}
        placement="bottom"
        size="auto"
        title="购物车"
        class="cart-drawer"
        onClose={() => setOpen(false)}
        footer={
          <Flex class="cart-drawer__footer">
            <Flex class="cart-drawer__total" align="baseline" gap={4}>
              <Text class="cart-drawer__total-label">合计</Text>
              <Text class="cart-drawer__total-value" strong>
                ￥{formatPrice(totalPrice())}
              </Text>
            </Flex>
            <Button variant="primary" disabled={!canPay()} onClick={handlePay}>
              去结算
            </Button>
          </Flex>
        }
      >
        <Flex class="cart-list" vertical>
          <Flex class="cart-list__header">
            <Text class="cart-list__header-text">已选 {totalCount()} 件</Text>
            <Button variant="text" class="cart-list__clear" onClick={() => setConfirmOpen(true)}>
              清空
            </Button>
          </Flex>
          <Show
            when={selectedFoods().length > 0}
            fallback={<Empty size="sm" description="购物车还是空的" />}
          >
            <List
              class="cart-list__items"
              dataSource={selectedFoods()}
              renderItem={(food) => (
                <List.Item class="cart-list__item" extra={<CartControl food={food} />}>
                  <Flex class="cart-list__info" vertical>
                    <Text class="cart-list__name">{food.name}</Text>
                    <Text class="cart-list__price" type="danger">
                      ￥{formatPrice(food.price * food.count)}
                    </Text>
                  </Flex>
                </List.Item>
              )}
            />
          </Show>
        </Flex>
      </Drawer>

      <Modal
        open={confirmOpen()}
        class="sell-dialog"
        title="清空购物车"
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="default" onClick={() => setConfirmOpen(false)}>
              取消
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                clearCart();
                setConfirmOpen(false);
              }}
            >
              清空
            </Button>
          </>
        }
      >
        <Paragraph class="dialog-text">确定要清空购物车里的所有商品吗？</Paragraph>
      </Modal>

      <Modal
        open={payOpen()}
        class="sell-dialog"
        title="支付"
        onClose={() => setPayOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setPayOpen(false)}>
            知道了
          </Button>
        }
      >
        <Paragraph class="dialog-text">您需要支付 {formatPrice(totalPrice())} 元</Paragraph>
      </Modal>
    </>
  );
}