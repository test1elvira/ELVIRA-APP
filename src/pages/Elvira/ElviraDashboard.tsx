import { useState } from 'react';
import { GenericDashboardLayout } from '../../components/layout';
import { PageContainer, PageHeader } from '../../components/common';
import { ELVIRA_NAVIGATION } from '../../constants';

export const ElviraDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <PageContainer>
            <PageHeader title="Elvira Overview" />
            <p className="text-gray-600 mt-4">AI-powered concierge dashboard overview</p>
          </PageContainer>
        );
      case 'ai-support':
        return (
          <PageContainer>
            <PageHeader title="AI Support" />
          </PageContainer>
        );
      case 'conversations':
        return (
          <PageContainer>
            <PageHeader title="Conversations" />
          </PageContainer>
        );
      case 'analytics':
        return (
          <PageContainer>
            <PageHeader title="Analytics" />
          </PageContainer>
        );
      case 'knowledge-base':
        return (
          <PageContainer>
            <PageHeader title="Knowledge Base" />
          </PageContainer>
        );
      case 'settings':
        return (
          <PageContainer>
            <PageHeader title="Settings" />
          </PageContainer>
        );
      default:
        return (
          <PageContainer>
            <PageHeader title="Elvira Overview" />
          </PageContainer>
        );
    }
  };

  return (
    <GenericDashboardLayout
      title="Elvira AI"
      subtitle="AI Concierge"
      systemLabel="Elvira Management System"
      navigationItems={ELVIRA_NAVIGATION}
      activeItem={activeSection}
      onNavigate={setActiveSection}
    >
      {renderContent()}
    </GenericDashboardLayout>
  );
};
