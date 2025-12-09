import React, { useEffect, useState } from 'react';

const useFetch = ({
  serviceFn,
  deps = [],
}: {
  serviceFn: any;
  deps: any[];
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    let active: boolean = true;
    (async () => {
      try {
        setLoading(true);
        const result = await serviceFn();
        if (active) setData(result);
      } catch (error: any) {
        if (active) setError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, deps);
  return { loading, error, data };
};

export default useFetch;
