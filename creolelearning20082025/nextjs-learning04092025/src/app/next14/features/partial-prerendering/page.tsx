"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PartialPrerenderingFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 14: Partial Prerendering (Preview)</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Partial Prerendering</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Partial Prerendering (PPR)</b> combines the benefits of static
            rendering and dynamic rendering. Static parts of a page are
            pre-rendered at build time, while dynamic regions are streamed in
            as needed.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show a PPR demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What is Partial Prerendering?</h2>
        <p className="text-gray-700 mb-2">
          Partial Prerendering lets you serve a static shell of the page
          instantly, while hydrating interactive or dynamic sections on demand.
          It improves performance while keeping dynamic flexibility.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Static shell → instant load</li>
          <li>Dynamic regions stream in when ready</li>
          <li>Great for dashboards, feeds, and personalized content</li>
          <li>Works with React Server Components + Suspense</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>PPR is in <b>preview</b> as of Next.js 14.</li>
          <li>
            Can be enabled at the <code>layout</code> or <code>page</code> level.
          </li>
          <li>Not yet fully stable — expect API changes in future releases.</li>
        </ul>
      </div>
    </div>
  );
}
