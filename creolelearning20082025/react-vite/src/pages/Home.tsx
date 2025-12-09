import React from 'react';
import { useNavigate } from 'react-router';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const Home = () => {
  const navigate = useNavigate();

  const topics = [
    { id: 1, title: 'React 18 Features', route: '/react18' },
    { id: 2, title: 'React 19 Features', route: '/react19' },
    { id: 3, title: 'React lifecycle methods', route: '/react-life-cycle' },
    { id: 4, title: 'React Hooks', route: '/hooks' },
    { id: 5, title: 'React Custom Hooks', route: '/custom-hooks' },
    { id: 6, title: 'React Components', route: '/component' },
    { id: 7, title: 'React Custom Component', route: '/custom-component' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📚 My React Learning Table</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[60%]">Topic</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {topics.map((topic) => (
            <TableRow key={topic.id}>
              <TableCell>{topic.title}</TableCell>
              <TableCell className="text-right">
                <Button variant="outline" onClick={() => navigate(topic.route)}>
                  Go →
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Home;
