"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TurbopackFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 13: Turbopack (Alpha)</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Turbopack</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Turbopack</b> is the new Rust-based bundler for Next.js. It’s designed
            to be the successor to Webpack, offering much faster build and HMR
            (Hot Module Replacement) speeds.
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
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What is Turbopack?</h2>
        <p className="text-gray-700 mb-2">
          Turbopack is built in Rust and optimized for incremental builds. It’s
          currently in <b>alpha</b>, but already shows major performance gains:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Up to <b>700x faster</b> than Webpack on large apps</li>
          <li>Up to <b>10x faster</b> HMR updates for React</li>
          <li>Incremental compilation for near-instant reloads</li>
          <li>Compatible with Next.js features out of the box</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Turbopack is in <b>alpha</b> and not yet recommended for production.
          </li>
          <li>
            To try it, run <code>next dev --turbo</code> in your Next.js 13 project.
          </li>
          <li>
            Full Webpack feature parity is still in progress — expect limitations.
          </li>
        </ul>
      </div>
    </div>
  );
}
