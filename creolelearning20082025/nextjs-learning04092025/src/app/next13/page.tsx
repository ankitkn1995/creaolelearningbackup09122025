'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Next13Page() {
  const [search, setSearch] = useState('');

  const features = [
    {
      id: 1,
      title: 'App Router',
      description: 'Introduction of the app directory for nested routing.',
      link: '/next13/features/app-router',
    },
    {
      id: 2,
      title: 'Server Components',
      description: 'React Server Components support out of the box.',
      link: '/next13/features/server-components',
    },
    {
      id: 3,
      title: 'Streaming & Suspense',
      description: 'Improved data fetching with streaming and suspense.',
      link: '/next13/features/streaming-suspense',
    },
    {
      id: 4,
      title: 'New Image Component',
      description: 'Optimized <Image /> with better defaults.',
      link: '/next13/features/image-component',
    },
    {
      id: 5,
      title: 'Turbopack (Alpha)',
      description: 'A new bundler replacing webpack for faster builds.',
      link: '/next13/features/turbopack-feature',
    },
  ];

  const filteredFeatures = features.filter((feature) =>
    feature.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🚀 Next.js 13 New Features</h1>
      <Input
        placeholder="Search features..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.map((feature) => (
            <Card
            key={feature.id}
              className="shadow-md flex flex-col justify-between"
            >
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  {feature.description}
                </p>

                <Link href={feature.link} className="w-full flex items-center justify-end">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </CardContent>
            </Card>
        ))}
      </div>

      {filteredFeatures.length === 0 && (
        <p className="mt-6 text-gray-500">No features found.</p>
      )}
    </div>
  );
}
