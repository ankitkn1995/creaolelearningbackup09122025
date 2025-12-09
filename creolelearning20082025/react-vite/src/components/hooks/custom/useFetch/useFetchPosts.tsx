import { fetchPosts } from '@/service/api';
import React, { useEffect, useState } from 'react';

const useFetchPosts = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const posts = await fetchPosts();
        if (active) setData(posts);
      } catch (error: any) {
        if (active) setError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
  }, []);
  return { loading, error, data };
};

export default useFetchPosts;
