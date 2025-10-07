import { useState } from "react";
import { ShoppingBag, Package } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  TableContent,
  type Tab,
} from "../../components/common";
import { useTableState } from "../../hooks";

export const HotelShopPage = () => {
  const [activeTab, setActiveTab] = useState("product-list");
  const tableState = useTableState();
  const ordersTableState = useTableState();

  const productListContent = (
    <TableContent
      tableState={tableState}
      icon={ShoppingBag}
      title="Product Catalog"
      description="No products available yet. Start building your hotel shop by adding products that guests can browse and purchase during their stay."
      searchPlaceholder="Search products..."
      filterTitle="Filter Products"
      addButtonLabel="ADD PRODUCT"
      onAddClick={() => console.log("Add product")}
    />
  );

  const ordersContent = (
    <TableContent
      tableState={ordersTableState}
      icon={Package}
      title="Order Management"
      description="No orders to display yet. Once guests start shopping, you'll be able to track and manage all orders from this dashboard."
      searchPlaceholder="Search orders..."
      filterTitle="Filter Orders"
      addButtonLabel="NEW ORDER"
    />
  );

  const tabs: Tab[] = [
    {
      id: "product-list",
      label: "Product List",
      icon: ShoppingBag,
      content: productListContent,
    },
    { id: "orders", label: "Orders", icon: Package, content: ordersContent },
  ];

  return (
    <PageContainer>
      <PageHeader title="Hotel Shop" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
