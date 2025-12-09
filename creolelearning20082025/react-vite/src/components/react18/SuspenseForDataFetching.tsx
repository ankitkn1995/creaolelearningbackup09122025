import React, {
  Suspense,
  useState,
  useTransition,
  useDeferredValue,
} from 'react';
import { Button } from '../ui/button';

// Fake API fetch function
const fetchData = () => {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve('🌟 Data loaded successfully!');
    }, 2000);
  });
};

// Wrap fetch in a "resource" for Suspense
const createResource = (promise: Promise<any>) => {
  let status = 'pending';
  let result: any;
  let suspender = promise.then(
    (r) => {
      status = 'success';
      result = r;
    },
    (e) => {
      status = 'error';
      result = e;
    }
  );

  return {
    read() {
      if (status === 'pending') throw suspender;
      if (status === 'error') throw result;
      if (status === 'success') return result;
    },
  };
};

// Initialize resource
let resource = createResource(fetchData());

const DataDisplay = () => {
  const data = resource.read(); // Suspense will catch the promise
  return <p className="text-lg font-semibold">{data}</p>;
};

const SuspenseForDataFetching = () => {
  const [reloadKey, setReloadKey] = useState(0);
  const [isPending, startTransition] = useTransition();
  const deferredReloadKey = useDeferredValue(reloadKey);

  const handleReload = () => {
    resource = createResource(fetchData());
    startTransition(() => {
      setReloadKey((k) => k + 1);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React 18: Suspense for Data Fetching
      </h1>
      <p className="mb-4 text-gray-700">
        <b>Suspense</b> lets React "wait" for async data before rendering a
        component. Combined with <b>React 18 concurrent features</b>, this makes
        async UI smoother and more responsive.
      </p>

      <div className="space-x-2 mb-4">
        <Button
          onClick={handleReload}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Reload Data
        </Button>
        {isPending && <span className="text-gray-500 ml-2">Updating…</span>}
      </div>

      <div className="mb-6">
        <Suspense fallback={<p className="text-gray-500">Loading...</p>}>
          <DataDisplay key={deferredReloadKey} />
        </Suspense>
      </div>

      {/* ✅ Key Points */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 Before React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Suspense was initially introduced in React 16.6, mainly for
            code-splitting using React.lazy
          </li>
          <li>
            Previously it works for lazy-loaded components, but not for data
            fetching.
          </li>
          <li>
            In React 17, you could not use Suspense to suspend for async data
            unless you used experimental APIs or third-party libraries like
            react-cache
          </li>
        </ul>
      </div>
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 React 18 Features Used:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Suspense for data fetching: wait for async data without manual state
            flags.
          </li>
          <li>
            Concurrent rendering: React can pause, delay, or interrupt renders
            for smoother UI.
          </li>
          <li>
            useTransition: mark non-urgent updates to show fallback UI while
            data updates.
          </li>
          <li>
            useDeferredValue: defer rendering non-critical values to keep UI
            responsive.
          </li>
          <li>
            Loading fallback UI is shown automatically while data is being
            fetched.
          </li>
          <li>
            Once data is ready, React renders the component automatically.
          </li>
        </ul>
      </div>
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">
          📖 Key Changes in React 18 Suspense:
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <b>Data fetching support:</b> Suspense can now "wait" for async data
            natively, without hacks.
          </li>
          <li>
            The component can <b>throw a promise</b> (like{' '}
            <code>resource.read()</code>), and React will suspend rendering
            until it resolves.
          </li>
          <li>
            <b>Concurrent rendering & streaming:</b> React 18 can pause, delay,
            or interrupt rendering to prioritize updates.
          </li>
          <li>
            Suspense boundaries integrate into this system, so{' '}
            <b>multiple components can load independently</b> without blocking
            the main UI.
          </li>
          <li>
            <b>useTransition:</b> lets you mark state updates as non-urgent and
            show fallback UI while the transition is in progress.
          </li>
          <li>
            <b>useDeferredValue:</b> defers rendering of non-critical updates to
            keep UI responsive.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SuspenseForDataFetching;
