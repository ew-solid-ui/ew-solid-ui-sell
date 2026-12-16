import { createSignal } from 'solid-js';
import { Layout, LayoutContent, Tabs } from 'ew-solid-ui';
import SellerHeader from './components/SellerHeader';
import Goods from './pages/Goods';
import Ratings from './pages/Ratings';
import Seller from './pages/Seller';

const TAB_ITEMS = [
  { key: 'goods', label: '商品', children: <Goods /> },
  { key: 'ratings', label: '评论', children: <Ratings /> },
  { key: 'seller', label: '商家', children: <Seller /> },
];

export default function App() {
  const [activeKey, setActiveKey] = createSignal('goods');

  return (
    <Layout class="app">
      <SellerHeader />
      <LayoutContent class="app__body" bare>
        <Tabs
          class="main-tabs"
          items={TAB_ITEMS}
          activeKey={activeKey()}
          keepAlive
          onChange={setActiveKey}
        />
      </LayoutContent>
    </Layout>
  );
}