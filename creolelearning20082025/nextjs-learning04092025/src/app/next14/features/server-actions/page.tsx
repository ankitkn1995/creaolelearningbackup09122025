"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ServerActionsFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 14: Server Actions</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Server Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            <b>Server Actions</b> let you define server-side logic and call it
            directly from client components — no need for separate API routes.
            They enable type-safe, secure, and performant server mutations.
          </p>

          <Button
            variant="outline"
            onClick={() => alert("This could show a Server Actions demo!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-purple-50 rounded">
        <h2 className="font-semibold mb-2">🚀 What are Server Actions?</h2>
        <p className="text-gray-700 mb-2">
          Server Actions unify client ↔ server communication by letting you call
          server functions directly inside your React components.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Call server code directly from client components</li>
          <li>No need for <code>/api</code> routes in many cases</li>
          <li>Runs securely on the server, not the client</li>
          <li>Supports async/await for database queries, writes, etc.</li>
        </ul>
      </div>

      {/* What's New in Next.js 14 */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🆕 What Changed from Next.js 13?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            In <b>Next.js 13</b>, Server Actions were an **experimental preview**.
          </li>
          <li>
            In <b>Next.js 14</b>, Server Actions are now **stable and production-ready**.
          </li>
          <li>Improved type safety with TypeScript support.</li>
          <li>Seamless integration with forms and event handlers.</li>
          <li>
            Better error handling + async streaming support when used with React
            Suspense.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Mark a function with <code>"use server"</code> to make it a Server Action.
          </li>
          <li>Works with forms and event handlers in client components.</li>
          <li>Still evolving — expect refinements in future releases.</li>
        </ul>
      </div>
    </div>
  );
}
