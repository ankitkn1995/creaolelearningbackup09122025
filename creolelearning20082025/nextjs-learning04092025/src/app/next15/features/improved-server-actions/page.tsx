"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ImprovedServerActionsFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚡ Next.js 15: Improved Server Actions
      </h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Server Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Server Actions</b> make it possible to call server-side logic
            directly from client components without creating separate API
            routes. In Next.js 15, Server Actions have been{" "}
            <b>improved and stabilized</b> with better ergonomics and
            performance.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show a Server Action demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What are Server Actions?</h2>
        <p className="text-gray-700 mb-2">
          Server Actions allow you to execute server-side functions directly
          from UI components without manually creating API endpoints.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Simplifies forms, mutations, and data updates</li>
          <li>Works with React’s <code>useFormState</code> and{" "}
          <code>useOptimistic</code></li>
          <li>Improves DX by reducing boilerplate</li>
        </ul>
      </div>

      {/* What's New in Next.js 15 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 14?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 14</b>, Server Actions were introduced in{" "}
            <b>preview</b>.
          </li>
          <li>
            In <b>Next.js 15</b>, Server Actions are{" "}
            <b>stable and production-ready</b>.
          </li>
          <li>Improved error handling and stack traces.</li>
          <li>
            Automatic serialization of complex inputs/outputs (objects, Dates,
            etc.).
          </li>
          <li>
            Better integration with <code>cache</code>, revalidation, and
            Suspense.
          </li>
          <li>Optimized performance with less network overhead.</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Mark server functions with <code>"use server"</code> directive.
          </li>
          <li>
            Best for <b>form submissions, mutations, and direct UI → DB</b>{" "}
            actions.
          </li>
          <li>
            Now safe to use in production apps starting in Next.js 15.
          </li>
        </ul>
      </div>
    </div>
  );
}
