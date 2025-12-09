import React, { useEffect, useState } from 'react';

const useFetchUrl = ({
  url,
  options={}
}: {
  url: string,
  options:any
}) => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    if(!url) return;
    const controller = new AbortController()
    const signal = controller.signal;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(url,{...options,signal});
      
        if(!res.ok) throw new Error(`Error ${res.status}`)
        const result = await res.json()
   
        setData(result);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return { loading, error, data };
};

export default useFetchUrl
