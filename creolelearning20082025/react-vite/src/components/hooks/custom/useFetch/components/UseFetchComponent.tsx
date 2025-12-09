import React from 'react';
import useFetch from '../useFetch';
import { fetchUsers } from '@/service/api';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const UseFetchComponent = () => {
  const {
    data: users,
    loading,
    error,
  } = useFetch({ serviceFn: fetchUsers, deps: [] });

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="p-4">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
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
      <h1 className="text-2xl font-bold mb-6">👥 Users</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(users as any)?.map((user: any) => (
          <Card key={user.id} className="hover:shadow-lg transition">
            <CardHeader className="flex flex-row items-center space-x-4">
              <Avatar>
                <AvatarFallback>
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <CardTitle>{user.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              <p>📧 {user.email}</p>
              <p>🏢 {user.company?.name}</p>
              <p>📍 {user.address?.city}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UseFetchComponent;
