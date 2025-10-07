import { useState } from "react";
import { Wifi, ShoppingBag, Plus } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  TableContent,
  type Tab,
} from "../../components/common";
import { useTableState } from "../../hooks";

export const AmenitiesPage = () => {
  const [activeTab, setActiveTab] = useState("amenity-list");
  const amenityTableState = useTableState();
  const ordersTableState = useTableState();

  const amenityListContent = (
    <TableContent
      tableState={amenityTableState}
      icon={Wifi}
      title="Amenity List"
      description="Manage hotel amenities and services."
      searchPlaceholder="Search amenities..."
      filterTitle="Filter Amenities"
      addButtonLabel="ADD AMENITY"
      addButtonIcon={Plus}
      onAddClick={() => console.log("Add amenity")}
    />
  );

  const ordersContent = (
    <TableContent
      tableState={ordersTableState}
      icon={ShoppingBag}
      title="Orders"
      description="Track amenity orders and requests."
      searchPlaceholder="Search orders..."
      filterTitle="Filter Orders"
      addButtonLabel="NEW ORDER"
    />
  );

  const tabs: Tab[] = [
    {
      id: "amenity-list",
      label: "Amenity List",
      icon: Wifi,
      content: amenityListContent,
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
      <PageHeader title="Amenities" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
