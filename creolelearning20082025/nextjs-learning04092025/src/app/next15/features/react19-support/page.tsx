"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function React19SupportFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ Next.js 15: React 19 Support
      </h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: React 19 in Next.js</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Next.js 15</b> ships with full support for{" "}
            <b>React 19</b>, enabling new concurrent features, hooks, and
            performance improvements.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show a React 19 demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What Does React 19 Add?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Improved <b>Concurrent Rendering</b> for smoother UI transitions.
          </li>
          <li>
            New hooks like <code>use</code> for better async handling.
          </li>
          <li>
            Better integration with <b>Server Components</b>.
          </li>
          <li>
            Improved <b>form actions</b> and server mutations.
          </li>
          <li>
            Performance optimizations in hydration and streaming.
          </li>
        </ul>
      </div>

      {/* What's New in Next.js 15 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 Next.js 15 Enhancements</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>React 19 is the default version for new Next.js 15 apps.</li>
          <li>
            Full compatibility with <b>Server Actions</b> and{" "}
            <b>Partial Prerendering</b>.
          </li>
          <li>
            Better support for <code>useFormStatus</code>, <code>use</code>, and
            suspense-driven features.
          </li>
          <li>Upgraded hydration model for faster startup.</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Migration Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Ensure all dependencies are compatible with React 19 before
            upgrading.
          </li>
          <li>
            Test <b>forms, Suspense, and Server Actions</b> after migration.
          </li>
          <li>
            Remove deprecated React 18 APIs (if any) when upgrading.
          </li>
        </ul>
      </div>
    </div>
  );
}
