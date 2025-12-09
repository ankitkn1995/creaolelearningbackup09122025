'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const topics = [
    { id: 1, title: 'Next.js 13 New Features', route: '/next13' },
    { id: 2, title: 'Next.js 14 New Features', route: '/next14' },
    { id: 3, title: 'Next.js 15 New Features', route: '/next15' },
    { id: 4, title: 'Rendering and Data Fetching', route: '/rendering' },
    { id: 5, title: 'Nextjs Guides', route: '/guides' },
    { id: 6, title: 'Nextjs Api References', route: '/api-reference' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📚 My Next.js Learning Table</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[70%]">Topic</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {topics.map((topic) => (
            <TableRow key={topic.id}>
              <TableCell>{topic.title}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="outline"
                  onClick={() => router.push(topic.route)}
                >
                  Go →
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
