'use client'

import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy } from 'lucide-react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const CodeBlock = ({ code, language }: { code: string; language: string }) => {
  const copyToClipboard = () => navigator.clipboard.writeText(code)

  return (
    <div className="relative mb-6">
      <Button
        size="sm"
        variant="outline"
        onClick={copyToClipboard}
        className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-md bg-muted/50"
      >
        <Copy className="h-4 w-4" /> Copy
      </Button>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{ borderRadius: '0.5rem', padding: '1rem' }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}

const SelfHostingPage = () => {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Self-Hosting Next.js</h1>
      <p className="text-muted-foreground">
        When deploying your Next.js app, you may want to configure how different
        features are handled depending on your infrastructure.
      </p>

      {/* Image Optimization */}
      <Card>
        <CardHeader>
          <CardTitle>Image Optimization</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <code>next/image</code> works with zero config when using{' '}
            <code>next start</code>. You can also configure a custom loader for
            external services, or disable it and still keep other{' '}
            <code>next/image</code> benefits.
          </p>
          <ul className="list-disc pl-6 text-sm">
            <li>Optimized at runtime, not build time.</li>
            <li>
              On Linux systems, you may need extra config to prevent memory
              spikes.
            </li>
            <li>Supports TTL configuration for caching.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Middleware */}
      <Card>
        <CardHeader>
          <CardTitle>Middleware</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Middleware runs with <strong>zero config</strong> when using{' '}
            <code>next start</code>. It uses the <strong>Edge runtime</strong>{' '}
            (subset of Node.js APIs).
          </p>
          <p>
            If you need full Node.js APIs, move logic into a Server Component or
            use <code>next.config.js</code> headers/rewrites.
          </p>
        </CardContent>
      </Card>

      {/* Environment Variables */}
      <Card>
        <CardHeader>
          <CardTitle>Environment Variables</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Environment variables are server-only by default. To expose them to
            the client, prefix with <code>NEXT_PUBLIC_</code>.
          </p>
          <h3 className="text-lg font-semibold mt-4">
            Example: dynamic rendering with env vars
          </h3>
          <CodeBlock
            language="ts"
            code={`import { connection } from 'next/server'

export default async function Component() {
  await connection()
  const value = process.env.MY_VALUE
  return <p>{value}</p>
}`}
          />
        </CardContent>
      </Card>

      {/* Caching and ISR */}
      <Card>
        <CardHeader>
          <CardTitle>Caching and ISR</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Next.js caches static pages, assets, and ISR revalidated content by
            default. Cache is stored <strong>on disk</strong> when
            self-hosting.
          </p>
          <p>
            You can configure a custom cache handler for shared storage across
            pods/instances.
          </p>
          <h3 className="text-lg font-semibold mt-4">next.config.js</h3>
          <CodeBlock
            language="js"
            code={`module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  cacheMaxMemorySize: 0, // disable default in-memory caching
}`}
          />
          <h3 className="text-lg font-semibold mt-4">cache-handler.js</h3>
          <CodeBlock
            language="js"
            code={`const cache = new Map()

module.exports = class CacheHandler {
  constructor(options) {
    this.options = options
  }

  async get(key) {
    return cache.get(key)
  }

  async set(key, data, ctx) {
    cache.set(key, {
      value: data,
      lastModified: Date.now(),
      tags: ctx.tags,
    })
  }

  async revalidateTag(tags) {
    tags = [tags].flat()
    for (let [key, value] of cache) {
      if (value.tags.some((tag) => tags.includes(tag))) {
        cache.delete(key)
      }
    }
  }

  resetRequestCache() {}
}`}
          />
        </CardContent>
      </Card>

      {/* Build Cache */}
      <Card>
        <CardHeader>
          <CardTitle>Build Cache</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use a consistent build ID across environments to prevent mismatched
            assets.
          </p>
          <CodeBlock
            language="js"
            code={`module.exports = {
  generateBuildId: async () => {
    return process.env.GIT_HASH
  },
}`}
          />
        </CardContent>
      </Card>

      {/* Streaming and Suspense */}
      <Card>
        <CardHeader>
          <CardTitle>Streaming and Suspense</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            App Router supports streaming responses. For Nginx, disable
            buffering:
          </p>
          <CodeBlock
            language="js"
            code={`module.exports = {
  async headers() {
    return [
      {
        source: '/:path*{/}?',
        headers: [
          { key: 'X-Accel-Buffering', value: 'no' },
        ],
      },
    ]
  },
}`}
          />
        </CardContent>
      </Card>

      {/* Partial Prerendering */}
      <Card>
        <CardHeader>
          <CardTitle>Partial Prerendering</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Partial Prerendering works by default on Node.js servers (
            <code>next start</code>) and with Docker containers.
          </p>
        </CardContent>
      </Card>

      {/* Usage with CDNs */}
      <Card>
        <CardHeader>
          <CardTitle>Usage with CDNs</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            When dynamic APIs are used, responses include{' '}
            <code>Cache-Control: private</code>. Fully static routes include{' '}
            <code>Cache-Control: public</code>.
          </p>
        </CardContent>
      </Card>

      {/* after hook */}
      <Card>
        <CardHeader>
          <CardTitle>Using after</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <code>after</code> is supported when self-hosting with{' '}
            <code>next start</code>. Ensure a graceful shutdown by sending{' '}
            <code>SIGINT</code> or <code>SIGTERM</code> so pending promises can
            resolve before exit.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default SelfHostingPage
