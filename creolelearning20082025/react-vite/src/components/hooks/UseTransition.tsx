import React, { useState, useTransition } from "react";

const BigList = ({ items }: { items: string[] }) => {
  return (
    <ul className="h-64 overflow-auto border rounded p-2 bg-white">
      {items.map((item, index) => (
        <li key={index} className="py-0.5 text-gray-700">
          {item}
        </li>
      ))}
    </ul>
  );
};

const UseTransition = () => {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  // Pre-generate a large dataset
  const items = Array.from({ length: 4000 }, (_, i) => `Item ${i + 1}`);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    setQuery(input); // urgent update (input typing is instant)

    // non-urgent update: filtering the large list
    startTransition(() => {
      const results = items.filter((item) =>
        item.toLowerCase().includes(input.toLowerCase())
      );
      setFiltered(results);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useTransition (Introduced in React 18)
      </h1>

      <p className="mb-4 text-gray-700">
        <code>useTransition</code> lets you mark updates as <b>non-urgent</b>,
        keeping the UI responsive while showing a pending state for slower
        renders.
      </p>

      {/* Input */}
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Type to filter..."
        className="border px-3 py-2 rounded w-full mb-4"
      />

      {/* Pending UI */}
      {/* {isPending && (
        <p className="text-blue-600 mb-2">⏳ Updating results...</p>
      )} */}

      {/* Filtered list */}
      <div className="mb-6">
        <BigList items={filtered} />
      </div>

      {/* Before vs After */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Typing in large lists caused <b>laggy inputs</b>.</li>
          <li>All updates were treated as equally urgent.</li>
          <li>No built-in way to show a "loading" state.</li>
        </ul>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Input stays <b>instant</b>, even with large renders.
          </li>
          <li>
            Expensive updates (like filtering) run inside{" "}
            <code>startTransition</code>.
          </li>
          <li>
            <code>isPending</code> lets you show feedback during slow updates.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UseTransition
