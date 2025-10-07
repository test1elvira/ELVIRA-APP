import { useState } from "react";
import { Plus, Grid3x3, List, MessageCircleQuestion } from "lucide-react";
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

export const QARecommendationsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActive, setFilterActive] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  return (
    <PageContainer>
      <PageHeader
        title="Q&A + Recommendations"
        toolbar={
          <ActionBar>
            <ActionBarSection align="left">
              <SearchInput
                placeholder="Search Q&A and recommendations..."
                value={searchQuery}
                onSearchChange={setSearchQuery}
                className="w-80"
              />
              <FilterButton
                active={filterActive}
                onClick={() => setFilterActive(!filterActive)}
                title="Filter items"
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
                ADD ITEM
              </Button>
            </ActionBarSection>
          </ActionBar>
        }
      />

      <div className="mt-6">
        <EmptyState
          icon={MessageCircleQuestion}
          title="Q&A + Recommendations"
          description="Create helpful content for your guests and staff. Build a knowledge base with frequently asked questions and personalized recommendations."
        />
      </div>
    </PageContainer>
  );
};
