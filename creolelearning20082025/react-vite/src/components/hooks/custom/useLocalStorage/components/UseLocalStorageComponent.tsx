import React from 'react';
import useLocalStorage from '../useLocalStorage';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const UseLocalStorageComponent = () => {
  const [name, setName] = useLocalStorage<string>({
    key: 'username',
    initialValue: 'Guest',
  });

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="username">Stored Name</Label>
        <Input
          id="username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <p className="text-gray-600">
        Current value in <code>localStorage</code>:{' '}
        <span className="font-semibold">{name}</span>
      </p>
    </div>
  );
};

export default UseLocalStorageComponent;
