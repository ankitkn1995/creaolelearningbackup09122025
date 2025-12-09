import React, { useCallback, useEffect, useState } from 'react';

const useLocalStorage = <T,>({
  key,
  initialValue,
}: {
  key: string;
  initialValue: T;
}) => {
  console.log(key, initialValue);
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.log(`Error reading localStorage key “${key}”`, error);
      return initialValue;
    }
  });
  useEffect(() => {
    try{
        window.localStorage.setItem(key,JSON.stringify(storedValue))
    }catch(error){
        console.log(`Error setting localStorage key “${key}”`, error)
    }
  }, [key, initialValue]);

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key “${key}”:`, error);
    }
  }, [key, initialValue]);
  return [storedValue, setStoredValue,removeValue] as const;
};

export default useLocalStorage;
