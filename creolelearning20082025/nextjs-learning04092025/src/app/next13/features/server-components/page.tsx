"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ServerComponentFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 13: Server Components</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Server Components</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Server Components</b> run only on the server, never shipped to the
            client. They let you fetch data securely, reduce bundle size, and
            improve performance by default.
          </p>

          <Button
            variant="outline"
            onClick={() =>
              alert("This could show a Server Component code example!")
            }
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🌍 What are Server Components?</h2>
        <p className="text-gray-700 mb-2">
          Server Components are React components that are rendered on the server
          and streamed to the client. They allow:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Data fetching without exposing credentials to the client</li>
          <li>No JavaScript bundle cost for purely server-rendered UI</li>
          <li>Seamless interop with Client Components</li>
          <li>Streaming responses for faster page loads</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>By default, components in <code>app/</code> are Server Components.</li>
          <li>
            Use <code>"use client"</code> at the top if you need client-side
            interactivity (hooks, event handlers, etc.).
          </li>
          <li>
            Server Components can import other Server Components or Client
            Components, but not the other way around.
          </li>
        </ul>
      </div>
    </div>
  );
}