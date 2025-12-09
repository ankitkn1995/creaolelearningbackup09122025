"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EnhancedRouterFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 14: Enhanced Router</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Enhanced Router</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            The <b>Enhanced Router</b> in Next.js 14 builds on the App Router
            introduced in v13, adding improved caching, better navigation
            performance, and more predictable routing behaviors.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show an Enhanced Router demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-indigo-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What is the Enhanced Router?</h2>
        <p className="text-gray-700 mb-2">
          The Enhanced Router refines the <code>app/</code> directory routing
          system, giving developers faster navigation and tighter integration
          with React features like <b>Streaming</b>, <b>Suspense</b>, and{" "}
          <b>Server Components</b>.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Smarter <b>client-side caching</b> of route segments</li>
          <li>Improved <b>prefetching</b> for links</li>
          <li>More reliable <b>error handling</b> across routes</li>
          <li>Works seamlessly with <b>Server Actions</b> and <b>PPR</b></li>
        </ul>
      </div>

      {/* What's New in Next.js 14 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 13?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 13</b>, the App Router introduced layouts, nested
            routing, and streaming, but some behaviors were inconsistent.
          </li>
          <li>
            In <b>Next.js 14</b>, the Enhanced Router adds{" "}
            <b>smarter caching</b>, <b>more reliable prefetching</b>, and{" "}
            <b>better integration</b> with caching APIs.
          </li>
          <li>
            Navigation between static + dynamic routes is now{" "}
            <b>faster and smoother</b>.
          </li>
          <li>
            Error and loading UI boundaries behave more consistently across
            route segments.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Uses the <code>app/</code> directory — not supported in <code>pages/</code>.</li>
          <li>Best combined with <b>Enhanced Caching</b> + <b>Partial Prerendering</b>.</li>
          <li>
            Make sure to use <code>&lt;Link prefetch /&gt;</code> for optimal
            navigation performance.
          </li>
        </ul>
      </div>
    </div>
  );
}
