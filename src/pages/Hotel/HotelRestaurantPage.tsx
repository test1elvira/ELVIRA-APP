import { useState } from 'react';
import { UtensilsCrossed, Menu, ShoppingBag } from 'lucide-react';
import { PageContainer, PageHeader, Tabs, type Tab } from '../../components/common';

export const HotelRestaurantPage = () => {
  const [activeTab, setActiveTab] = useState('restaurants');

  const restaurantsContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <UtensilsCrossed size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Restaurants</h3>
      <p className="text-gray-500">Manage hotel restaurants and dining venues.</p>
    </div>
  );

  const menuListContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <Menu size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Menu List</h3>
      <p className="text-gray-500">Manage restaurant menus and food items.</p>
    </div>
  );

  const ordersContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <ShoppingBag size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Orders</h3>
      <p className="text-gray-500">Track restaurant orders and deliveries.</p>
    </div>
  );

  const tabs: Tab[] = [
    { id: 'restaurants', label: 'Restaurants', icon: UtensilsCrossed, content: restaurantsContent },
    { id: 'menu-list', label: 'Menu List', icon: Menu, content: menuListContent },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, content: ordersContent },
  ];

  return (
    <PageContainer>
      <PageHeader title="Hotel Restaurant" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
