import React, { useState, useDeferredValue } from "react";

const BigList = ({ query }: { query: string }) => {
  // simulate heavy computation
  const items = Array.from({ length: 5000 }, (_, i) => `Item ${i + 1}`);
  const filtered = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ul className="h-64 overflow-auto border rounded p-2 bg-white">
      {filtered.map((item, index) => (
        <li key={index} className="py-0.5 text-gray-700">
          {item}
        </li>
      ))}
    </ul>
  );
};

const UseDeferredValue = () => {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query); // ✅ defer heavy updates

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useDeferredValue (Introduced in React 18)
      </h1>

      <p className="mb-4 text-gray-700">
        <code>useDeferredValue</code> lets you keep the UI responsive by
        deferring expensive updates while showing immediate feedback for user
        input.
      </p>

      {/* Input field */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type to filter..."
        className="border px-3 py-2 rounded w-full mb-4"
      />

      {/* Demo */}
      <div className="mb-6">
        <BigList query={deferredQuery} />
      </div>

      {/* Before vs After */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Typing caused <b>laggy inputs</b> with large lists.</li>
          <li>Every keystroke triggered <b>heavy re-renders</b>.</li>
          <li>Users experienced slow UI feedback.</li>
        </ul>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Input stays <b>fast & responsive</b>.
          </li>
          <li>
            Expensive UI updates are <b>deferred</b> until browser is ready.
          </li>
          <li>Smoother experience with large lists or complex UIs.</li>
        </ul>
      </div>
    </div>
  );
};

export default UseDeferredValue
