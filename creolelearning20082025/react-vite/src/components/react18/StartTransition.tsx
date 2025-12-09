import React, { startTransition, useState } from "react";

const StartTransition = () => {
  const [query, setQuery] = useState("");
  const [list, setList] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("Typing:", e.target.value);
    setQuery(e.target.value);

    startTransition(() => {
      // Simulate a heavy computation by generating a large list
      const newList = Array.from(
        { length: 10000 },
        (_, i) => `${e.target.value} Item ${i + 1}`
      );
      setList(newList);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React 18: startTransition</h1>

      <p>
        <b>startTransition</b> in React is a function that allows marking state
        updates as <strong>"transitions"</strong>, which are non-urgent updates
        that can be deferred to prevent blocking the user interface.
      </p>

      <p className="mb-4 text-gray-700">
        <code>startTransition</code> lets you mark updates as{" "}
        <strong>non-urgent</strong>. This keeps the UI responsive while React
        renders large updates in the background.
      </p>

      <div className="mb-6">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Type something..."
          className="border rounded px-3 py-2 w-full"
        />
        <p className="text-sm text-gray-500 mt-2">
          Try typing fast — typing stays smooth even while 10,000 items render.
        </p>
      </div>

      <ul className="h-[300px] overflow-auto border rounded p-2">
        {list.map((item, index) => (
          <li key={index} className="text-sm text-gray-600">
            {item}
          </li>
        ))}
      </ul>

      {/* ✅ Key Points */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 Key Points:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Urgent updates (like typing) happen immediately.</li>
          <li>Non-urgent updates (like rendering a huge list) are deferred.</li>
          <li>This prevents UI from feeling “laggy”.</li>
        </ul>
      </div>

      {/* ✅ Debounce vs startTransition */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">⚡ Debounce vs startTransition</h2>
        <p className="mb-2 text-gray-700">
          Both help with performance but solve <b>different problems</b>:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <b>Debounce</b>: waits until the user <u>stops typing</u> before
            running an expensive update. Good for <strong>API calls</strong>.
          </li>
          <li>
            <b>startTransition</b>: runs urgent updates (typing) immediately but
            defers heavy UI work (rendering). Keeps UI{" "}
            <strong>buttery smooth</strong>.
          </li>
          <li>
            You can <strong>combine both</strong>: debounce API calls + use{" "}
            <code>startTransition</code> for heavy UI rendering.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default StartTransition;
