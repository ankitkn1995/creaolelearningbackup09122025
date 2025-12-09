'use client';
import React from 'react';
import useLocalStorage from '../useLocalStorage';
import { Button } from '@/components/ui/button';

const UseLocalStorageRemoveComponent = () => {
  const [user, setUser, removeUser] = useLocalStorage<string>({
    key: 'username',
    initialValue: 'Guest',
  });

  return (
    <div className="space-y-4">
      <p className="text-gray-600">
        Stored user: <span className="font-semibold">{user}</span>
      </p>
      <div className="flex gap-2">
        <Button onClick={() => setUser('John Doe')}>Set to John Doe</Button>
        <Button variant="destructive" onClick={removeUser}>
          Remove User
        </Button>
      </div>
    </div>
  );
};

export default UseLocalStorageRemoveComponent;
