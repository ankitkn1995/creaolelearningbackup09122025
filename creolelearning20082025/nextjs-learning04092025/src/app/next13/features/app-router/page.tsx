"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AppRouterFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🚀 Next.js 13: App Router</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: App Directory Routing</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            The <b>App Router</b> introduces a new way of defining routes using
            the <code>app/</code> directory. It supports nested layouts,
            streaming, and server components by default.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could link to a code demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">📘 What is the App Router?</h2>
        <p className="text-gray-700 mb-2">
          The App Router replaces the old <code>pages/</code> system. It allows:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Nested layouts with shared UI (headers, sidebars, etc.)</li>
          <li>Server and client components combined in one app</li>
          <li>Streaming + Suspense support for faster rendering</li>
          <li>File-based routing with React conventions</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Still compatible with <code>pages/</code> for gradual migration.</li>
          <li>Layouts and templates are new primitives introduced in v13.</li>
          <li>
            Each route segment can have its own <code>loading.tsx</code>,{" "}
            <code>error.tsx</code>, and <code>layout.tsx</code>.
          </li>
        </ul>
      </div>
    </div>
  );
}
