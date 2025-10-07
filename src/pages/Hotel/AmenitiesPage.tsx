import { useState } from 'react';
import { Wifi, ShoppingBag } from 'lucide-react';
import { PageContainer, PageHeader, Tabs, type Tab } from '../../components/common';

export const AmenitiesPage = () => {
  const [activeTab, setActiveTab] = useState('amenity-list');

  const amenityListContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <Wifi size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Amenity List</h3>
      <p className="text-gray-500">Manage hotel amenities and services.</p>
    </div>
  );

  const ordersContent = (
    <div className="mt-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <ShoppingBag size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Orders</h3>
      <p className="text-gray-500">Track amenity orders and requests.</p>
    </div>
  );

  const tabs: Tab[] = [
    { id: 'amenity-list', label: 'Amenity List', icon: Wifi, content: amenityListContent },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, content: ordersContent },
  ];

  return (
    <PageContainer>
      <PageHeader title="Amenities" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
