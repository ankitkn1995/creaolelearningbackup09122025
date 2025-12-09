import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// 🔑 Lifecycle methods grouped by phase
const lifecycleMethods = [
  // Mounting Phase
  {
    id: 'constructor',
    title: 'constructor()',
    phase: 'Mounting',
    route: '/lifecycle/constructor',
  },
  {
    id: 'getDerivedStateFromProps',
    title: 'static getDerivedStateFromProps()',
    phase: 'Mounting',
    route: '/lifecycle/getderivedstatefromprops',
  },
  {
    id: 'render',
    title: 'render()',
    phase: 'Mounting',
    route: '/lifecycle/render',
  },
  {
    id: 'componentDidMount',
    title: 'componentDidMount()',
    phase: 'Mounting',
    route: '/lifecycle/componentdidmount',
  },

  // Updating Phase
  {
    id: 'getDerivedStateFromProps-update',
    title: 'static getDerivedStateFromProps()',
    phase: 'Updating',
    route: '/lifecycle/getderivedstatefromprops',
  },
  {
    id: 'shouldComponentUpdate',
    title: 'shouldComponentUpdate()',
    phase: 'Updating',
    route: '/lifecycle/shouldcomponentupdate',
  },
  {
    id: 'render-update',
    title: 'render()',
    phase: 'Updating',
    route: '/lifecycle/render',
  },
  {
    id: 'getSnapshotBeforeUpdate',
    title: 'getSnapshotBeforeUpdate()',
    phase: 'Updating',
    route: '/lifecycle/getsnapshotbeforeupdate',
  },
  {
    id: 'componentDidUpdate',
    title: 'componentDidUpdate()',
    phase: 'Updating',
    route: '/lifecycle/componentdidupdate',
  },

  // Unmounting Phase
  {
    id: 'componentWillUnmount',
    title: 'componentWillUnmount()',
    phase: 'Unmounting',
    route: '/lifecycle/componentwillunmount',
  },
  // Error Handling Phase
  {
    id: 'getDerivedStateFromError',
    title: 'static getDerivedStateFromError(error)',
    phase: 'Error Handling Phase',
    route: '/lifecycle/getderivedstatefromerror',
  },
  {
    id: 'componentDidCatch',
    title: 'componentDidCatch(error, info)',
    phase: 'Error Handling Phase',
    route: '/lifecycle/componentdidcatch',
  },
  // Deprecated methods (React 16.3 → marked unsafe)
  {
    id: 'componentWillMount',
    title: 'componentWillMount() (❌ Deprecated)',
    phase: 'Deprecated',
    route: '/lifecycle/componentwillmount',
    deprecated: true,
  },
  {
    id: 'componentWillReceiveProps',
    title: 'componentWillReceiveProps() (❌ Deprecated)',
    phase: 'Deprecated',
    route: '/lifecycle/componentwillreceiveprops',
    deprecated: true,
  },
  {
    id: 'componentWillUpdate',
    title: 'componentWillUpdate() (❌ Deprecated)',
    phase: 'Deprecated',
    route: '/lifecycle/componentwillupdate',
    deprecated: true,
  },
];

const ReactLifecyclePage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  // Filter lifecycle methods by search
  const filteredMethods = lifecycleMethods.filter((method) =>
    method.title.toLowerCase().includes(search.toLowerCase())
  );

  // Group by phase
  const grouped = filteredMethods.reduce(
    (acc: Record<string, typeof lifecycleMethods>, method) => {
      acc[method.phase] = acc[method.phase] || [];
      acc[method.phase].push(method);
      return acc;
    },
    {}
  );

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">⚛️ React - Lifecycle Methods</h1>

      {/* Search box */}
      <div className="mb-6 max-w-md">
        <Input
          type="text"
          placeholder="🔍 Search lifecycle methods..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Phase Sections */}
      {Object.keys(grouped).map((phase) => (
        <div key={phase} className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{phase} Phase</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped[phase].map((method) => (
              <Card
                key={method.id}
                className={`hover:shadow-lg transition cursor-pointer ${
                  method.deprecated ? 'border-red-500' : ''
                }`}
                onClick={() => navigate(method.route)}
              >
                <CardHeader>
                  <CardTitle
                    className={method.deprecated ? 'text-red-600' : ''}
                  >
                    {method.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={method.deprecated ? 'destructive' : 'outline'}
                    onClick={() => navigate(method.route)}
                  >
                    Learn →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReactLifecyclePage;
