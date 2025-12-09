"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TurbopackFasterBuildsFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚡ Next.js 15: Faster Builds with Turbopack
      </h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Turbopack in Action</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Turbopack</b>, the next-generation bundler built in Rust by the
            creators of Webpack, becomes <b>faster and more stable</b> in
            Next.js 15. It drastically reduces build times and improves the
            local dev experience.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show a Turbopack demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">🚀 Why Turbopack?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Rust-powered bundler for extreme performance.</li>
          <li>
            <b>10x faster</b> updates compared to Webpack in development.
          </li>
          <li>
            <b>700x faster</b> cold start performance in large applications.
          </li>
          <li>Designed as the successor to Webpack.</li>
        </ul>
      </div>

      {/* What's New in Next.js 15 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 Improvements from Next.js 14</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 13</b>, Turbopack was in <b>alpha</b>.
          </li>
          <li>
            In <b>Next.js 14</b>, Turbopack became more <b>stable</b> for dev
            workflows.
          </li>
          <li>
            In <b>Next.js 15</b>, Turbopack delivers{" "}
            <b>faster production builds</b> and improved HMR (Hot Module
            Reloading).
          </li>
          <li>Better plugin ecosystem & compatibility with Next.js features.</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Turbopack is now the <b>default dev bundler</b> in Next.js 15.
          </li>
          <li>
            Production builds are significantly faster — especially on large
            apps.
          </li>
          <li>
            Migration from Webpack is smooth, but test your custom plugins.
          </li>
        </ul>
      </div>
    </div>
  );
}
