import React from 'react';
import useFetchUrl from '../useFetchUrl';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const UseFetchUrlComponent = () => {
  const { data, loading, error } = useFetchUrl({
    url: 'https://jsonplaceholder.typicode.com/todos',
    options: {},
  });
console.log(data)
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="p-4">
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-4 w-full" />
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertTitle>❌ Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">✅ Todos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(data as any)?.slice(0, 12).map((todo: any) => (
          <Card key={todo.id} className="hover:shadow-lg transition">
            <CardHeader>
              <CardTitle
                className={`line-clamp-1 ${
                  todo.completed ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {todo.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">
                Status:{' '}
                <span
                  className={`font-semibold ${
                    todo.completed ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {todo.completed ? 'Completed' : 'Pending'}
                </span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UseFetchUrlComponent;
