"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EnhancedCachingFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 14: Enhanced Caching</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Enhanced Caching</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Enhanced Caching</b> in Next.js 14 improves how data and static
            assets are cached across routes, server components, and fetch calls.
            It reduces redundant requests, speeds up navigation, and improves
            performance for both static and dynamic pages.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show an Enhanced Caching demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What is Enhanced Caching?</h2>
        <p className="text-gray-700 mb-2">
          Enhanced Caching makes Next.js smarter at reusing results from{" "}
          <code>fetch</code>, Server Actions, and static assets. Instead of
          re-fetching on each request, data can be cached and shared across
          server components and routes.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Automatic <b>request deduplication</b></li>
          <li>Better <b>revalidation</b> with <code>fetch()</code> options</li>
          <li>Cache-aware <b>navigation between routes</b></li>
          <li>Works seamlessly with React Server Components</li>
        </ul>
      </div>

      {/* What's New in Next.js 14 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 13?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 13</b>, caching existed but required more{" "}
            <code>fetch</code> configurations and had limited deduplication.
          </li>
          <li>
            In <b>Next.js 14</b>, Enhanced Caching is <b>on by default</b> and
            smarter about deduplicating requests across the tree.
          </li>
          <li>
            Stronger integration with <code>revalidateTag</code> and{" "}
            <code>revalidatePath</code>.
          </li>
          <li>
            Improved cache invalidation when using <b>Server Actions</b> or{" "}
            <b>mutations</b>.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Use <code>fetch(url, {`{ cache: "no-store" }`})</code> to opt-out of
            caching.
          </li>
          <li>
            Use <code>revalidateTag</code> or <code>revalidatePath</code> after
            mutations to keep data fresh.
          </li>
          <li>Enhanced caching applies to both static and dynamic routes.</li>
        </ul>
      </div>
    </div>
  );
}
