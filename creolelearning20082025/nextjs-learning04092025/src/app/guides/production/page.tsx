import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Light as SyntaxHighlighter } from "react-syntax-highlighter"
import ts from "react-syntax-highlighter/dist/esm/languages/hljs/typescript"
import { atomOneLight } from "react-syntax-highlighter/dist/esm/styles/hljs"

SyntaxHighlighter.registerLanguage("typescript", ts)

const ProductionPage = () => {
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">How to Optimize Your Next.js Application for Production</h1>
      <p className="text-muted-foreground">
        Before taking your Next.js application to production, there are some optimizations and patterns you should consider implementing for the best user experience, performance, and security.
      </p>

      {/* Automatic optimizations */}
      <Card>
        <CardHeader>
          <CardTitle>Automatic Optimizations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Server Components:</strong> Run on the server, don’t add to client JS bundles.</li>
            <li><strong>Code-splitting:</strong> Automatic per-route code splitting. Lazy load Client Components if needed.</li>
            <li><strong>Prefetching:</strong> Routes in the viewport are preloaded in the background.</li>
            <li><strong>Static Rendering:</strong> Pages pre-rendered at build time and cached.</li>
            <li><strong>Caching:</strong> Requests, rendered output, and assets are cached by default.</li>
          </ul>
        </CardContent>
      </Card>

      {/* During development */}
      <Card>
        <CardHeader>
          <CardTitle>During Development</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <h3 className="font-semibold">Routing and Rendering</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use <code>&lt;Link&gt;</code> for navigation and prefetching.</li>
            <li>Handle errors gracefully with custom error and 404 pages.</li>
            <li>Compose Server and Client Components carefully to avoid large bundles.</li>
            <li>Be cautious with Dynamic APIs (cookies, searchParams) as they force Dynamic Rendering.</li>
          </ul>

          <h3 className="font-semibold">Data Fetching and Caching</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Fetch data inside Server Components whenever possible.</li>
            <li>Use Route Handlers for Client Components to access backend resources.</li>
            <li>Leverage <code>&lt;Suspense&gt;</code> and streaming for non-blocking UI.</li>
            <li>Verify caching behavior of requests and static assets.</li>
          </ul>

          <h3 className="font-semibold">UI and Accessibility</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use Server Actions for forms and validation.</li>
            <li>Add <code>app/global-error.tsx</code> and <code>app/global-not-found.tsx</code> for consistent UI.</li>
            <li>Optimize fonts with the Font Module.</li>
            <li>Use <code>&lt;Image&gt;</code> for responsive, optimized images.</li>
            <li>Use <code>&lt;Script&gt;</code> for optimized third-party script loading.</li>
          </ul>

          <h3 className="font-semibold">Security</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use tainting to protect sensitive data.</li>
            <li>Secure Server Actions with proper authorization checks.</li>
            <li>Keep secrets in environment variables and ignore <code>.env.*</code> in git.</li>
            <li>Add a Content Security Policy (CSP).</li>
          </ul>

          <h3 className="font-semibold">Metadata and SEO</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use Metadata API for SEO-friendly titles and descriptions.</li>
            <li>Create OG images for social sharing.</li>
            <li>Generate sitemaps and robots.txt for better search indexing.</li>
          </ul>

          <h3 className="font-semibold">Type Safety</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use TypeScript for type safety.</li>
            <li>Use the Next.js TypeScript plugin for error checking.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Before going to production */}
      <Card>
        <CardHeader>
          <CardTitle>Before Going to Production</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Build and test your app in production mode:</p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`next build
next start`}
          </SyntaxHighlighter>

          <h3 className="font-semibold">Core Web Vitals</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Run Lighthouse in incognito for performance insights.</li>
            <li>Use <code>useReportWebVitals</code> to send metrics to analytics tools.</li>
          </ul>

          <h3 className="font-semibold">Bundle Analysis</h3>
          <p>Use the <code>@next/bundle-analyzer</code> plugin to check your JavaScript bundle sizes.</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Import Cost</strong>, <strong>Package Phobia</strong>, <strong>Bundle Phobia</strong>, and <strong>bundlejs</strong> can also help evaluate dependencies.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

export default ProductionPage