import { useState } from 'react';
import { GenericDashboardLayout } from '../../components/layout';
import { PageContainer, PageHeader } from '../../components/common';
import { THIRD_PARTY_NAVIGATION } from '../../constants';

export const ThirdPartyDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <PageContainer>
            <PageHeader title="Third Party Overview" />
            <p className="text-gray-600 mt-4">Third party services and integrations overview</p>
          </PageContainer>
        );
      case 'partners':
        return (
          <PageContainer>
            <PageHeader title="Partners" />
          </PageContainer>
        );
      case 'integrations':
        return (
          <PageContainer>
            <PageHeader title="Integrations" />
          </PageContainer>
        );
      case 'services':
        return (
          <PageContainer>
            <PageHeader title="Services" />
          </PageContainer>
        );
      case 'billing':
        return (
          <PageContainer>
            <PageHeader title="Billing" />
          </PageContainer>
        );
      case 'contracts':
        return (
          <PageContainer>
            <PageHeader title="Contracts" />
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
            <PageHeader title="Third Party Overview" />
          </PageContainer>
        );
    }
  };

  return (
    <GenericDashboardLayout
      title="Third Party Services"
      subtitle="Service Provider"
      systemLabel="Third Party Management"
      navigationItems={THIRD_PARTY_NAVIGATION}
      activeItem={activeSection}
      onNavigate={setActiveSection}
    >
      {renderContent()}
    </GenericDashboardLayout>
  );
};
