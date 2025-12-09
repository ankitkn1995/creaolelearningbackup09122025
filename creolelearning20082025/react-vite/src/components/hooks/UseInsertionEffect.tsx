import React, { useInsertionEffect, useState } from 'react';

const DynamicStyledBox = () => {
  const [color, setColor] = useState('blue');

  // Insert styles before React paints
  useInsertionEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .dynamic-box {
        width: 150px;
        height: 150px;
        border-radius: 8px;
        background-color: ${color};
        transition: background-color 0.3s ease;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [color]);

  return (
    <div>
      <div className="dynamic-box mb-4"></div>
      <button
        onClick={() =>
          setColor(
            color === 'blue' ? 'green' : color === 'green' ? 'red' : 'blue'
          )
        }
        className="px-4 py-2 bg-gray-700 text-white rounded"
      >
        Change Color
      </button>
    </div>
  );
};

const UseInsertionEffect = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useInsertionEffect (Introduced in React 18)
      </h1>

      <p className="mb-4 text-gray-700">
        <code>useInsertionEffect</code> is a hook for injecting styles
        synchronously <b>before DOM mutations</b>. It’s mainly used by CSS-in-JS
        libraries to avoid flickering or unstyled content during rendering.
      </p>

      {/* Demo */}
      <div className="mb-6 p-4 bg-gray-50 rounded">
        <DynamicStyledBox />
      </div>

      {/* Before vs After */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            CSS-in-JS injected styles inside <code>useLayoutEffect</code>.
          </li>
          <li>
            Caused <b>Flash of Unstyled Content (FOUC)</b>.
          </li>
          <li>Styles could appear a frame late.</li>
        </ul>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>useInsertionEffect</code> injects styles <b>before paint</b>.
          </li>
          <li>No more flickering or FOUC.</li>
          <li>Safe for concurrent rendering.</li>
        </ul>
      </div>
    </div>
  );
};

export default UseInsertionEffect;
