import { useState } from 'react';
import { ShoppingBag, Package } from 'lucide-react';
import { PageContainer, PageHeader, Tabs, type Tab } from '../../components/common';

export const HotelShopPage = () => {
  const [activeTab, setActiveTab] = useState('product-list');

  const productListContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <ShoppingBag size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Product List</h3>
      <p className="text-gray-500">Manage hotel shop products and inventory.</p>
    </div>
  );

  const ordersContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <Package size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Orders</h3>
      <p className="text-gray-500">Track shop orders and deliveries.</p>
    </div>
  );

  const tabs: Tab[] = [
    { id: 'product-list', label: 'Product List', icon: ShoppingBag, content: productListContent },
    { id: 'orders', label: 'Orders', icon: Package, content: ordersContent },
  ];

  return (
    <PageContainer>
      <PageHeader title="Hotel Shop" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
