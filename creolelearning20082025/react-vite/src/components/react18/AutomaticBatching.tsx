import React, { useState } from "react";
import { Button } from "../ui/button";

const AutomaticBatching = () => {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);

  const handleClick = () => {
    // Before React 18:
    // This would trigger TWO renders (one for count, one for flag)
    // In React 18: batched → ONE render
    setCount((c) => c + 1);
    setFlag((f) => !f);

    console.log("Count and Flag updated");
  };

  const handleAsyncUpdate = () => {
    setTimeout(() => {
      // ✅ In React 17: this would cause 2 separate renders
      // ✅ In React 18: still batched → 1 render only
      setCount((c) => c + 1);
      setFlag((f) => !f);
      console.log("Async Count and Flag updated");
    }, 1000);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React 18: Automatic Batching</h1>

      <p className="mb-4 text-gray-700">
        <b>Automatic Batching</b> means React groups multiple state updates
        together into a single render — even inside async code like{" "}
        <code>setTimeout</code> or <code>fetch</code>.  
        This makes rendering faster and prevents unnecessary re-renders.
      </p>

      <div className="space-x-2 mb-4">
        <Button
          onClick={handleClick}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Update (Sync)
        </Button>
        <Button
          onClick={handleAsyncUpdate}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Update (Async)
        </Button>
      </div>

      <div className="mb-6">
        <p className="text-lg">Count: <span className="font-semibold">{count}</span></p>
        <p className="text-lg">Flag: <span className="font-semibold">{flag.toString()}</span></p>
      </div>

      {/* ✅ Key Points */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 Key Points:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Before React 18: batching only inside React events.</li>
          <li>React 18: batching works in <strong>async callbacks</strong> too.</li>
          <li>Multiple <code>setState</code> calls → only <strong>one re-render</strong>.</li>
          <li>Improves performance automatically without extra code.</li>
        </ul>
      </div>
    </div>
  );
};

export default AutomaticBatching;
