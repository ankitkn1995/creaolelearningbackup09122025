import React, { useId } from "react";

const UseId = () => {
  const emailId = useId();
  const passwordId = useId();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useId (Introduced in React 18)
      </h1>

      <p className="mb-4 text-gray-700">
        The <code>useId</code> hook generates <b>unique, stable IDs</b> that work
        across the client and server, ensuring no collisions in concurrent
        rendering.
      </p>

      {/* Form Demo */}
      <form className="space-y-4 mb-6">
        <div>
          <label
            htmlFor={emailId}
            className="block font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            id={emailId}
            type="email"
            className="border px-3 py-2 rounded w-full"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label
            htmlFor={passwordId}
            className="block font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <input
            id={passwordId}
            type="password"
            className="border px-3 py-2 rounded w-full"
            placeholder="Enter your password"
          />
        </div>
      </form>

      {/* Before React 18 */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Developers manually created IDs (e.g., <code>Math.random()</code>).
          </li>
          <li>
            Could cause <b>SSR mismatch</b> and hydration issues.
          </li>
          <li>IDs risked collisions across components.</li>
        </ul>
      </div>

      {/* After React 18 */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>useId</code> guarantees <b>unique, stable IDs</b>.
          </li>
          <li>Works seamlessly with concurrent rendering.</li>
          <li>
            Solves SSR + hydration mismatches automatically.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UseId;
