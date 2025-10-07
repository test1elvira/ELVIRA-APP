import { useState } from "react";
import { UtensilsCrossed, Menu, ShoppingBag, Plus } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  TableContent,
  type Tab,
} from "../../components/common";
import { useTableState } from "../../hooks";

export const HotelRestaurantPage = () => {
  const [activeTab, setActiveTab] = useState("restaurants");
  const restaurantsTableState = useTableState();
  const menuTableState = useTableState();
  const ordersTableState = useTableState();

  const restaurantsContent = (
    <TableContent
      tableState={restaurantsTableState}
      icon={UtensilsCrossed}
      title="Restaurants"
      description="Manage hotel restaurants and dining venues."
      searchPlaceholder="Search restaurants..."
      filterTitle="Filter Restaurants"
      addButtonLabel="ADD RESTAURANT"
      addButtonIcon={Plus}
      onAddClick={() => console.log("Add restaurant")}
    />
  );

  const menuListContent = (
    <TableContent
      tableState={menuTableState}
      icon={Menu}
      title="Menu List"
      description="Manage restaurant menus and food items."
      searchPlaceholder="Search menu items..."
      filterTitle="Filter Menu Items"
      addButtonLabel="ADD MENU ITEM"
      addButtonIcon={Plus}
      onAddClick={() => console.log("Add menu item")}
    />
  );

  const ordersContent = (
    <TableContent
      tableState={ordersTableState}
      icon={ShoppingBag}
      title="Orders"
      description="Track restaurant orders and deliveries."
      searchPlaceholder="Search orders..."
      filterTitle="Filter Orders"
      addButtonLabel="ADD ORDER"
      addButtonIcon={Plus}
      onAddClick={() => console.log("Add order")}
    />
  );

  const tabs: Tab[] = [
    {
      id: "restaurants",
      label: "Restaurants",
      icon: UtensilsCrossed,
      content: restaurantsContent,
    },
    {
      id: "menu-list",
      label: "Menu List",
      icon: Menu,
      content: menuListContent,
    },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingBag,
      content: ordersContent,
    },
  ];

  return (
    <PageContainer>
      <PageHeader title="Hotel Restaurant" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
