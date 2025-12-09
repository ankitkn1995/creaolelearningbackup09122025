"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EnhancedRenderingFlexibilityFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        🎨 Next.js 15: Enhanced Rendering Flexibility
      </h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Flexible Rendering Modes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Next.js 15</b> introduces <b>enhanced rendering flexibility</b>,
            allowing developers to combine <b>Static</b>, <b>Dynamic</b>, and{" "}
            <b>Streaming</b> rendering strategies seamlessly within the same
            application.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show a rendering demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What Does This Mean?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Mix <b>Static Site Generation (SSG)</b>,{" "}
            <b>Server-Side Rendering (SSR)</b>, and <b>ISR</b> on a per-route
            basis.
          </li>
          <li>
            Use <b>Partial Prerendering (PPR)</b> for hybrid static + dynamic
            pages.
          </li>
          <li>
            Stream UI progressively with React <b>Suspense</b> and{" "}
            <b>server components</b>.
          </li>
          <li>
            Define rendering strategies at the <b>segment</b> or{" "}
            <b>component</b> level.
          </li>
        </ul>
      </div>

      {/* What's New in Next.js 15 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 14?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 14</b>, rendering flexibility was tied closely to{" "}
            <b>App Router + PPR (preview)</b>.
          </li>
          <li>
            In <b>Next.js 15</b>, PPR is <b>stable</b> and integrates smoothly
            with caching + revalidation.
          </li>
          <li>
            More granular rendering control (per-layout, per-segment, and
            per-component).
          </li>
          <li>
            Easier migration from legacy <code>pages/</code> with mixed rendering
            strategies.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Works best with <b>Server Actions</b> and{" "}
            <b>Enhanced Router</b>.
          </li>
          <li>
            Choose rendering mode via <code>fetch</code> options, segment
            configs, or Suspense boundaries.
          </li>
          <li>
            Stable enough for production apps starting with Next.js 15.
          </li>
        </ul>
      </div>
    </div>
  );
}