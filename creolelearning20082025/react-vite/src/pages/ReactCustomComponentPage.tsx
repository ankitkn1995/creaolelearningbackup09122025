import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const customComponents = [
  { id: 'card', title: 'Card', route: '/custom-components/card' },
  { id: 'tabs', title: 'Tabs', route: '/custom-components/tabs' },
  { id: 'accordion', title: 'Accordion', route: '/custom-components/accordion' },
  { id: 'modal', title: 'Modal', route: '/custom-components/modal' },
  { id: 'drawer', title: 'Drawer', route: '/custom-components/drawer' },
  { id: 'dashboard', title: 'Dashboard', route: '/custom-components/dashboard' },
  { id: 'tooltip', title: 'Tooltip', route: '/custom-components/tooltip' },
  { id: 'dropdown', title: 'Dropdown', route: '/custom-components/dropdown' },
  { id: 'pagination', title: 'Pagination', route: '/custom-components/pagination' },
  { id: 'table', title: 'Table', route: '/custom-components/table' },
  { id: 'stepper', title: 'Stepper', route: '/custom-components/stepper' },
  { id: 'toast', title: 'Toast', route: '/custom-components/toast' },
  { id: 'skeleton', title: 'Skeleton Loader', route: '/custom-components/skeleton' },
  { id: 'avatar', title: 'Avatar', route: '/custom-components/avatar' },
  { id: 'calendar', title: 'Calendar', route: '/custom-components/calendar' },
];

const ReactCustomComponentPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filteredComponents = customComponents.filter((comp) =>
    comp.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">
        ⚛️ Custom UI Components Library
      </h1>

      {/* Search */}
      <div className="mb-6 max-w-md">
        <Input
          type="text"
          placeholder="🔍 Search components..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComponents.length > 0 ? (
          filteredComponents.map((comp) => (
            <Card
              key={comp.id}
              className="hover:shadow-lg transition cursor-pointer"
              onClick={() => navigate(comp.route)}
            >
              <CardHeader>
                <CardTitle>{comp.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" onClick={() => navigate(comp.route)}>
                  Preview →
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            ❌ No components found
          </p>
        )}
      </div>
    </div>
  );
};

export default ReactCustomComponentPage;
