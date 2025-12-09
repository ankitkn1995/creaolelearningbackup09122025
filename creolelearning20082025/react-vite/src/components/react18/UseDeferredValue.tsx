import React, { useDeferredValue, useMemo, useState } from 'react';

const UseDeferredValue = () => {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const bigList = useMemo(() => {
    const items = [];
    for (let i = 0; i < 5000; i++) {
      items.push(`Item ${i + 1}`);
    }
    return items.filter((item) =>
      item.toLowerCase().includes(deferredQuery.toLowerCase())
    );
  }, [deferredQuery]);
  // const bigList = useMemo(() => {
  //   const items = [];
  //   for (let i = 0; i < 5000; i++) {
  //     items.push(`Item ${i + 1}`);
  //   }
  //   return items.filter((item) =>
  //     item.toLowerCase().includes(query.toLowerCase())
  //   );
  // }, [query])
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React 18: useDeferredValue</h1>

      <p className="mb-4 text-gray-700">
        <b>useDeferredValue</b> lets you keep your UI responsive by deferring
        expensive updates. Instead of delaying typing (like debounce), it
        updates the input immediately while React works on heavy rendering in
        the background.
      </p>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type to filter 5000 items..."
        className="border rounded px-3 py-2 w-full mb-4"
      />

      <p className="text-sm text-gray-500 mb-4">
        Typing stays instant — but the filtered list below may update slightly
        later, keeping the input smooth.
      </p>

      <ul className="h-[300px] overflow-auto border rounded p-2">
        {bigList.map((item, index) => (
          <li key={index} className="text-sm text-gray-600">
            {item}
          </li>
        ))}
      </ul>

      {/* ✅ Key Points */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 Key Points:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>useDeferredValue</code> gives you a{' '}
            <strong>lagging copy</strong> of state.
          </li>
          <li>Great for passing down props into heavy components.</li>
          <li>
            Input feels instant while rendering “catches up” in background.
          </li>
        </ul>
      </div>

      {/* ✅ Why useMemo */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h2 className="font-semibold mb-2">⚡ Why combine with useMemo?</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>
            <code>useDeferredValue</code> just gives you a lagging version of
            some state.
          </li>
          <li>
            If you then run a heavy computation (like filtering 5,000+ items),
            React will still re-run it <strong>every render</strong>.
          </li>
          <li>
            <code>useMemo</code> ensures that computation only runs when the{' '}
            <strong>deferred value changes</strong> → huge performance boost.
          </li>
        </ul>
      </div>

      {/* ✅ Difference Section */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
        <h2 className="font-semibold mb-2">
          🔄 Difference: startTransition vs useDeferredValue
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>
            <strong>startTransition</strong> → Wrap a state update and mark it
            non-urgent.
          </li>
          <li>
            <strong>useDeferredValue</strong> → Create a "lagging" version of a
            value (good for props/inputs).
          </li>
          <li>
            Both keep UI responsive, but <code>useDeferredValue</code> is
            simpler for passing values into heavy child components.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UseDeferredValue;
