"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StreamingSuspenseFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⏳ Next.js 13: Streaming & Suspense
      </h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Streaming + Suspense</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Streaming</b> allows the server to progressively send rendered UI
            to the client. <b>Suspense</b> lets you show fallback content while
            components wait for data or resources.
          </p>

          <Button
            variant="outline"
            onClick={() =>
              alert("This could show a Streaming & Suspense code example!")
            }
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-indigo-50 rounded">
        <h2 className="font-semibold mb-2">🌊 What is Streaming?</h2>
        <p className="text-gray-700 mb-2">
          Instead of waiting for the whole page to be ready, the server streams
          parts of the UI as soon as they’re rendered. This means:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Faster time-to-first-byte (TTFB)</li>
          <li>Immediate rendering of shell/UI while data loads</li>
          <li>Better UX on slow networks</li>
        </ul>

        <h2 className="font-semibold mt-4 mb-2">🌀 What is Suspense?</h2>
        <p className="text-gray-700 mb-2">
          Suspense is a React primitive that lets you declare a <i>loading
          state</i> while waiting for async operations:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Show fallback UI while data is being fetched</li>
          <li>Works seamlessly with Server Components and Streaming</li>
          <li>Granular loading states for better user experience</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Use <code>{`<Suspense fallback={<Loading />}>`}</code> around
            components that fetch data.
          </li>
          <li>
            Works great with <code>loading.tsx</code> in the{" "}
            <code>app/</code> directory.
          </li>
          <li>
            Combine with Server Components for the best performance and minimal
            bundle size.
          </li>
        </ul>
      </div>
    </div>
  );
}
``