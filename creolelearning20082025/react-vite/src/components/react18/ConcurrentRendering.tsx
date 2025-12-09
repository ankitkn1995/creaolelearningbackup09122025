import React, { useState, startTransition } from "react";

const ConcurrentRendering = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);

    // Non-urgent update: big list
    startTransition(() => {
      const newList = Array.from({ length: 5000 }, (_, i) => `${value} Item ${i + 1}`);
      setList(newList);
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React 18: Concurrent Rendering</h1>
      
      <p className="mb-4 text-gray-700">
        In React 18, rendering is <strong>concurrent</strong>. React can pause,
        interrupt, and resume rendering so urgent updates (like typing) feel
        instant while non-urgent work (like rendering 5,000 items) happens in the background.
      </p>

      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Type something..."
        className="border rounded px-3 py-2 w-full mb-4"
      />

      <p className="text-sm text-gray-500 mb-4">
        Typing stays smooth while the big list renders below.
      </p>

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
          <li>React 18 introduces <strong>Concurrent Rendering</strong>.</li>
          <li>React can pause, resume, or abandon rendering if needed.</li>
          <li>Urgent updates (like typing) never feel blocked.</li>
          <li>
            Use <code>startTransition</code> to tell React which updates are
            <strong> non-urgent</strong>.
          </li>
        </ul>
      </div>

      {/* ✅ Difference Section */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
        <h2 className="font-semibold mb-2">⚡ Difference: Concurrent Rendering vs startTransition</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>
            <strong>Concurrent Rendering</strong> → The <em>engine</em> inside React 18+.  
            React can pause, resume, and cancel work by default.
          </li>
          <li>
            <strong>startTransition</strong> → The <em>API</em> you use to tell React:  
            “This update is <u>low-priority</u>, don’t block urgent updates for it.”
          </li>
          <li>
            Without <code>startTransition</code>, all updates are treated as urgent.  
            Heavy updates may still cause lag even though React is concurrent.
          </li>
          <li>
            With <code>startTransition</code>, urgent updates (like typing) stay snappy,  
            while React schedules heavy updates (like big list rendering) in the background.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ConcurrentRendering;
