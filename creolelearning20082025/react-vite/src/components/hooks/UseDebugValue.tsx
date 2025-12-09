import React, { useState, useDebugValue } from "react";

function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  // Show debug label in React DevTools
  useDebugValue(isOnline ? "✅ Online" : "❌ Offline");

  return [isOnline, setIsOnline] as const;
}

const UseDebugValue = () => {
  const [isOnline, setIsOnline] = useOnlineStatus();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useDebugValue (Introduced in React 16.8)
      </h1>

      <p className="mb-4 text-gray-700">
        The <code>useDebugValue</code> hook lets you add <b>labels</b> to custom
        hooks for better debugging in React DevTools.
      </p>

      {/* Demo UI */}
      <div className="mb-6">
        <p className="text-lg">
          Status:{" "}
          <span
            className={`font-semibold ${
              isOnline ? "text-green-600" : "text-red-600"
            }`}
          >
            {isOnline ? "Online ✅" : "Offline ❌"}
          </span>
        </p>
        <button
          onClick={() => setIsOnline((prev) => !prev)}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Toggle Status
        </button>
      </div>

      {/* Before React 16.8 */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 16.8:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Custom hooks had no debug labels in DevTools.</li>
          <li>Harder to inspect hook states.</li>
          <li>Developers relied on <code>console.log</code>.</li>
        </ul>
      </div>

      {/* After React 16.8 */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 16.8:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>useDebugValue</code> shows labels for custom hooks in DevTools.
          </li>
          <li>Improves debugging without extra logs.</li>
          <li>Helps differentiate multiple custom hooks.</li>
        </ul>
      </div>
    </div>
  );
};

export default UseDebugValue
