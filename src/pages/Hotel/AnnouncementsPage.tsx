import { useState } from "react";
import { Plus, Grid3x3, List, Megaphone } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  SearchInput,
  FilterButton,
  IconButton,
  Button,
  ActionBar,
  ActionBarSection,
  EmptyState,
} from "../../components/common";

export const AnnouncementsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActive, setFilterActive] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  return (
    <PageContainer>
      <PageHeader
        title="Announcements"
        toolbar={
          <ActionBar>
            <ActionBarSection align="left">
              <SearchInput
                placeholder="Search announcements..."
                value={searchQuery}
                onSearchChange={setSearchQuery}
                className="w-80"
              />
              <FilterButton
                active={filterActive}
                onClick={() => setFilterActive(!filterActive)}
                title="Filter announcements"
              />
            </ActionBarSection>

            <ActionBarSection align="right">
              <IconButton
                icon={Grid3x3}
                variant={viewMode === "grid" ? "solid" : "default"}
                onClick={() => setViewMode("grid")}
                title="Grid view"
              />
              <IconButton
                icon={List}
                variant={viewMode === "list" ? "solid" : "default"}
                onClick={() => setViewMode("list")}
                title="List view"
              />
              <Button variant="dark" leftIcon={Plus}>
                ADD ANNOUNCEMENT
              </Button>
            </ActionBarSection>
          </ActionBar>
        }
      />

      <div className="mt-6">
        <EmptyState
          icon={Megaphone}
          title="Announcements"
          description="Manage hotel announcements and important notices for guests and staff."
        />
      </div>
    </PageContainer>
  );
};
