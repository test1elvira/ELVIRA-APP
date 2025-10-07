import { Bot } from "lucide-react";
import { PageContainer, PageHeader, EmptyState } from "../../components/common";

export const HotelAISupport = () => {
  return (
    <PageContainer>
      <PageHeader title="AI Support" />
      <EmptyState
        icon={Bot}
        title="AI Support Center"
        description="Access AI assistance, troubleshooting guides, and system configuration options."
      />
    </PageContainer>
  );
};
