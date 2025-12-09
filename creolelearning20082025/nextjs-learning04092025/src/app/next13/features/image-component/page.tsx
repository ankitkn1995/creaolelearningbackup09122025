"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ImageComponentFeature() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🖼️ Next.js 13: New Image Component</h1>

      {/* Demo / Example */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Example: Next.js Image</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            The <b>new Image component</b> in Next.js 13 has a simplified API,
            automatic optimization, and better developer experience.
          </p>

          <div className="mb-4">
            <Image
              src="/next.svg"
              alt="Next.js Logo"
              width={200}
              height={120}
              className="rounded shadow"
            />
          </div>

          <Button
            variant="outline"
            onClick={() => alert("This could show a code example of <Image />!")}
          >
            View Code Example →
          </Button>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-purple-50 rounded">
        <h2 className="font-semibold mb-2">📷 What’s New in the Image Component?</h2>
        <p className="text-gray-700 mb-2">
          Next.js 13 introduces improvements to <code>{`<Image />`}</code>:
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Simplified props with automatic width & height handling</li>
          <li>Native support for <code>fill</code> layouts and responsive design</li>
          <li>Built-in lazy loading & blur-up placeholders</li>
          <li>Optimized performance for modern browsers</li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            You no longer need to pass <code>layout</code> — use <code>fill</code>,{" "}
            <code>width</code>, and <code>height</code> instead.
          </li>
          <li>
            Placeholders can be <code>blur</code> or <code>empty</code>.
          </li>
          <li>
            Images are still optimized on-demand, and can integrate with{" "}
            <code>next.config.js</code> for remote domains.
          </li>
        </ul>
      </div>
    </div>
  );
}
