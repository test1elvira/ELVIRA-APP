import { useState } from 'react';
import { Briefcase, Grid3x3, List } from 'lucide-react';
import {
  PageContainer,
  PageHeader,
  SearchInput,
  FilterButton,
  IconButton,
  ActionBar,
  ActionBarSection,
} from '../../components/common';

export const ThirdPartyManagementPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterActive, setFilterActive] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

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
                variant={viewMode === 'grid' ? 'solid' : 'default'}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              />
              <IconButton
                icon={List}
                variant={viewMode === 'list' ? 'solid' : 'default'}
                onClick={() => setViewMode('list')}
                title="List view"
              />
            </ActionBarSection>
          </ActionBar>
        }
      />

      <div className="mt-12 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 rounded-full mb-6">
          <Briefcase size={40} className="text-blue-500" />
        </div>

        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          Third Party Service Management
        </h3>

        <p className="text-gray-600 mb-8 leading-relaxed">
          This section will allow you to manage relationships with third-party service providers,
          track service agreements, monitor integration status, and coordinate external partnerships
          that enhance your hotel operations.
        </p>

        <div className="bg-gray-50 rounded-lg p-6 text-left">
          <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
            Planned Features
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Partner and vendor management system</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Service tracking and performance monitoring</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Contract management and renewal tracking</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Integration status dashboard</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Communication and support ticket system</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Billing and payment coordination</span>
            </li>
          </ul>
        </div>
      </div>
    </PageContainer>
  );
};
