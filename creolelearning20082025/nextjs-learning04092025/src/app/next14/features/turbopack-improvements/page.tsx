"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ImprovedTurbopackFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 14: Improved Turbopack</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Turbopack in Next.js 14</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Turbopack</b> is the Rust-based successor to Webpack, designed for
            extreme speed and scalability. With Next.js 14, Turbopack is{" "}
            <b>more stable, feature-complete, and production-ready</b> compared
            to its alpha release in v13.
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
          Turbopack is a next-generation bundler written in Rust. It powers{" "}
          <code>next dev</code> with near-instant startup, fast HMR (Hot Module
          Replacement), and incremental builds that scale to massive projects.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>⚡ Lightning-fast dev server startup</li>
          <li>🔥 Ultra-fast HMR for React components</li>
          <li>📦 Incremental builds for large apps</li>
          <li>🦀 Rust-powered performance</li>
        </ul>
      </div>

      {/* What's New in Next.js 14 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 13?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 13</b>, Turbopack was in <b>alpha</b>, missing many
            Webpack features and not production-ready.
          </li>
          <li>
            In <b>Next.js 14</b>, Turbopack supports <b>more Next.js features</b>
            like Server Actions, Partial Prerendering, and Enhanced Router.
          </li>
          <li>
            Stability improvements and bug fixes make it usable on real projects.
          </li>
          <li>
            Better compatibility with existing Webpack configurations and loaders.
          </li>
          <li>
            Still evolving, but much closer to being a <b>full Webpack replacement</b>.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Run <code>next dev --turbo</code> to enable Turbopack in development.
          </li>
          <li>
            Production builds (<code>next build</code>) still use Webpack by
            default — Turbopack support is coming soon.
          </li>
          <li>
            Best suited for development workflows today, but expanding rapidly.
          </li>
        </ul>
      </div>
    </div>
  );
}