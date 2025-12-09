import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { Button } from '../ui/button';
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Expose only the focus method
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current?.focus();
    },
    clear: () => {
      if (inputRef.current) inputRef.current.value = "";
    },
  }));

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Type something..."
      className="border px-3 py-2 rounded w-full"
    />
  );
});

const UseImperativeHandle = () => {
  const inputRef = useRef<{ focus: () => void; clear: () => void }>(null);
  console.log(inputRef.current)
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useImperativeHandle (Introduced in React 16.8)
      </h1>

      <p className="mb-4 text-gray-700">
        The <code>useImperativeHandle</code> hook customizes the value exposed
        by <code>ref</code>. Instead of exposing the entire DOM node, you can
        provide a controlled set of methods.
      </p>

      {/* Demo */}
      <div className="space-x-2 mb-4">
        <Button
          onClick={() => inputRef.current?.focus()}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Focus Input
        </Button>
        <Button
          onClick={() => inputRef.current?.clear()}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Clear Input
        </Button>
      </div>

      <CustomInput ref={inputRef} />

      {/* Before React 16.8 */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 16.8:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>ref</code> always returned the entire DOM node.
          </li>
          <li>Exposing specific methods required manual workarounds.</li>
          <li>Encapsulation of reusable input logic was harder.</li>
        </ul>
      </div>

      {/* After React 16.8 */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 16.8:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>useImperativeHandle</code> lets you define a **custom API**.
          </li>
          <li>
            Only exposes the methods you want (e.g., <code>focus</code>,{' '}
            <code>clear</code>).
          </li>
          <li>Improves component encapsulation and reusability.</li>
        </ul>
      </div>
    </div>
  );
};

export default UseImperativeHandle;
