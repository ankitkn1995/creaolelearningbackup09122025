import React, { useState, useEffect, useCallback } from 'react';

// Debounce function
const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};

const DebounceSearch = () => {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchData = useCallback(async (searchQuery) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users?name_like=${searchQuery}`,
        { method: 'GET' }
      );
      const userRes = await res.json();
      setUsers(userRes);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedFetchData = useCallback(debounce((query) => fetchData(query), 1000), [fetchData]);

  useEffect(() => {
    debouncedFetchData(query);
  }, [query]);

  return (
    <div>
      <input
        name="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users"
      />
      {loading && <p>Loading...</p>}
      <div>
        {users.length > 0 ? (
          users.map((user) => (
            <div key={user.id}>
              <p>
                {user.id} {user.name}
              </p>
            </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
};

export default DebounceSearch;
