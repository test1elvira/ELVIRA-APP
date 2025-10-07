import { useState } from "react";
import { Briefcase, Grid3x3, List } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  SearchInput,
  FilterButton,
  IconButton,
  ActionBar,
  ActionBarSection,
  EmptyState,
} from "../../components/common";

export const ThirdPartyManagementPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActive, setFilterActive] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <PageContainer>
      <PageHeader
        title="Third Party Management"
        toolbar={
          <ActionBar>
            <ActionBarSection align="left">
              <SearchInput
                placeholder="Search third parties..."
                value={searchQuery}
                onSearchChange={setSearchQuery}
                className="w-80"
              />
              <FilterButton
                active={filterActive}
                onClick={() => setFilterActive(!filterActive)}
                title="Filter partners"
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
            </ActionBarSection>
          </ActionBar>
        }
      />

      <div className="mt-6">
        <EmptyState
          icon={Briefcase}
          title="Third Party Service Management"
          description="Manage relationships with third-party service providers, track service agreements, monitor integration status, and coordinate external partnerships that enhance your hotel operations."
        />
      </div>
    </PageContainer>
  );
};
