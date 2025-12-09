import React, { Suspense, use } from "react";
import { preload } from "react-dom";
import { Button } from "../ui/button";

// Fake API fetch with delay
const fetchMessage = () =>
  new Promise<string>((resolve) => {
    setTimeout(() => resolve("🌟 Data + Assets Ready!"), 2000);
  });

// Async Component using `use()` (React 19)
const AsyncMessage = ({ promise }: { promise: Promise<string> }) => {
  const msg = use(promise); // ✅ waits for promise
  return <p className="text-lg font-semibold">{msg}</p>;
};

const SuspenseComponentImprovement = () => {
  const [promise, setPromise] = React.useState(fetchMessage);

  const handleReload = () => {
    setPromise(fetchMessage()); // trigger new async request
  };

  // Preload critical assets with React 19 APIs
  React.useEffect(() => {
    preload("/styles/theme.css", { as: "style" });
    preload("/fonts/Inter.woff2", { as: "font", crossOrigin: "anonymous" });
    preload("/images/banner.jpg", { as: "image" });
  }, []);

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React 19: Improved Suspense
      </h1>

      <p className="mb-4 text-gray-700">
        In React 18, Suspense improved <b>data fetching</b>. In React 19,
        Suspense expands to handle <b>assets, streaming, and async components</b>.
      </p>

      {/* Demo */}
      <div className="space-x-2 mb-4">
        <Button
          onClick={handleReload}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Reload
        </Button>
      </div>

      <div className="mb-6">
        <Suspense fallback={<p className="text-gray-500">⏳ Loading...</p>}>
          <AsyncMessage promise={promise} />
          <img
            src="/images/banner.jpg"
            alt="Banner"
            className="mt-4 rounded shadow"
          />
        </Suspense>
      </div>

      {/* Before React 19 */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 React 18:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>Suspense mainly supported <b>data fetching</b>.</li>
          <li>
            Assets like <b>styles, fonts, and images</b> could still cause
            flickering (FOUC).
          </li>
          <li>Extra logic needed to sync assets with UI.</li>
        </ul>
      </div>


      {/* After React 19 */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 19:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <b>Lifecycle Suspense</b> — waits for data + assets before showing
            UI.
          </li>
          <li>
            <b>Streaming Suspense</b> — components load progressively with RSC.
          </li>
          <li>
            Works seamlessly with the new <b>use()</b> hook for async
            components.
          </li>
          <li>
            No more FOUC — fonts and styles are preloaded with Suspense support.
          </li>
        </ul>
      </div>

      {/* Conclusion */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🚀 Conclusion:</h2>
        <p className="text-gray-700">
          React 19 takes <b>Suspense</b> beyond data fetching: it now manages{' '}
          <b>assets, async components, and streaming</b>. This makes
          applications faster, smoother, and free from flickering.
        </p>
      </div>
    </div>
  );
};

export default SuspenseComponentImprovement;
