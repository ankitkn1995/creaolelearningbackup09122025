import React, { Suspense, use } from 'react';
import { Button } from '../ui/button';

// Simulate API fetch
const fetchData = () =>
  new Promise<string>((resolve) =>
    setTimeout(() => resolve('🌟 Data loaded successfully via use()!'), 2000)
  );

// Child component using use()
const UseHookDataDisplay = ({ promise }: { promise: Promise<string> }) => {
  const data = use(promise); // Suspends until the promise resolves
  return <p className="text-lg font-semibold">{data}</p>;
};

const UseHookFeature = () => {
  const [reloadKey, setReloadKey] = React.useState(0);

  // Create a new promise only when reloadKey changes
  const dataPromise = React.useMemo(() => fetchData(), [reloadKey]);

  const handleReload = () => setReloadKey((k) => k + 1);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React 19: use() Hook Feature</h1>
      <p className="mb-4 text-gray-700">
        The <b>use()</b> hook lets React suspend a component until an async
        operation resolves. Reload button triggers a new promise.
      </p>

      <div className="space-x-2 mb-4">
        <Button
          onClick={handleReload}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Reload Data
        </Button>
      </div>

      <div className="mb-6">
        <Suspense fallback={<p className="text-gray-500">Loading...</p>}>
          <UseHookDataDisplay promise={dataPromise} key={reloadKey} />
        </Suspense>
      </div>

      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 Key Points:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <b>use()</b> suspends rendering until the promise resolves.
          </li>
          <li>Creating the promise outside the component allows controlled reloads.
          </li>
          <li>Reload button triggers a new promise and shows the loading state.
          </li>
          <li>No need for <code>useEffect</code> or <code>useState</code> for async data inside the child component.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UseHookFeature;
