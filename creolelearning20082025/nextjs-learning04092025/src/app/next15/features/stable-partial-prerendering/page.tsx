"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StablePartialPrerenderingFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚡ Next.js 15: Stable Partial Prerendering (PPR)
      </h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Partial Prerendering</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Partial Prerendering (PPR)</b> is now <b>stable</b> in Next.js
            15. It combines the benefits of static rendering and dynamic
            streaming, delivering a fast static shell while hydrating dynamic
            content on demand.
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
          PPR allows you to serve the static parts of a page instantly while
          streaming in dynamic or personalized content when it’s ready.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Static shell loads instantly for faster TTFB</li>
          <li>Dynamic regions stream in progressively</li>
          <li>Built on React Server Components + Suspense</li>
          <li>Ideal for dashboards, feeds, and hybrid pages</li>
        </ul>
      </div>

      {/* What's New in Next.js 15 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 14?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 14</b>, PPR was in <b>preview</b> with limited
            stability.
          </li>
          <li>
            In <b>Next.js 15</b>, PPR is <b>stable and production-ready</b>.
          </li>
          <li>
            Better integration with <code>fetch()</code> caching + revalidation.
          </li>
          <li>
            Improved developer ergonomics with automatic static/dynamic splits.
          </li>
          <li>
            More consistent behavior across <code>layout.tsx</code>,{" "}
            <code>page.tsx</code>, and nested routes.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Enable PPR per route by marking segments as{" "}
            <code>static</code> or <code>dynamic</code>.
          </li>
          <li>
            Works best with <b>Enhanced Router</b> and <b>Server Actions</b>.
          </li>
          <li>
            Now safe to adopt in production apps starting in Next.js 15.
          </li>
        </ul>
      </div>
    </div>
  );
}
