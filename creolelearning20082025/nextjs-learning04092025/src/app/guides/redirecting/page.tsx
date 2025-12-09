'use client'

import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Button } from '@/components/ui/button'
import { Copy } from 'lucide-react'

const CodeBlock = ({ code, language }: { code: string; language: string }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
  }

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

const RedirectsPage = () => {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Handling Redirects in Next.js</h1>
      <p className="text-muted-foreground">
        Next.js provides multiple ways to handle redirects depending on whether
        you need them on the server, client, during config, or at scale. This
        guide covers all available options with examples.
      </p>

      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Redirect Options Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full border-collapse border text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="border p-2 text-left">API</th>
                <th className="border p-2 text-left">Purpose</th>
                <th className="border p-2 text-left">Where</th>
                <th className="border p-2 text-left">Status Code</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">redirect</td>
                <td className="border p-2">
                  Redirect user after a mutation or event
                </td>
                <td className="border p-2">
                  Server Components, Server Actions, Route Handlers
                </td>
                <td className="border p-2">307 or 303</td>
              </tr>
              <tr>
                <td className="border p-2">permanentRedirect</td>
                <td className="border p-2">
                  Redirect user after a mutation permanently
                </td>
                <td className="border p-2">
                  Server Components, Server Actions, Route Handlers
                </td>
                <td className="border p-2">308</td>
              </tr>
              <tr>
                <td className="border p-2">useRouter</td>
                <td className="border p-2">
                  Perform client-side navigation on events
                </td>
                <td className="border p-2">Client Components</td>
                <td className="border p-2">N/A</td>
              </tr>
              <tr>
                <td className="border p-2">redirects in next.config.js</td>
                <td className="border p-2">
                  Redirect incoming requests based on path
                </td>
                <td className="border p-2">next.config.js</td>
                <td className="border p-2">307 or 308</td>
              </tr>
              <tr>
                <td className="border p-2">NextResponse.redirect</td>
                <td className="border p-2">
                  Redirect incoming requests conditionally
                </td>
                <td className="border p-2">Middleware</td>
                <td className="border p-2">Any</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* redirect function */}
      <Card>
        <CardHeader>
          <CardTitle>redirect function</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            The <code>redirect</code> function allows you to redirect users in
            Server Components, Route Handlers, and Server Actions. Often used
            after mutations (like creating a post).
          </p>
          <CodeBlock
            language="tsx"
            code={`'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createPost(id: string) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidatePath('/posts') // Update cached posts
  redirect(\`/post/\${id}\`) // Navigate to the new post
}`}
          />
          <ul className="list-disc pl-6 text-sm">
            <li>Default status: 307 (Temporary Redirect).</li>
            <li>
              In Server Actions → returns 303 (See Other), common for POST →
              success page.
            </li>
            <li>
              Throws an error → call it outside try/catch if using error
              handling.
            </li>
            <li>Supports absolute URLs (internal &amp; external).</li>
          </ul>
        </CardContent>
      </Card>

      {/* permanentRedirect */}
      <Card>
        <CardHeader>
          <CardTitle>permanentRedirect function</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use <code>permanentRedirect</code> for permanent redirects (status
            308). Typically used when a resource has a new canonical URL (e.g.
            user profile updates).
          </p>
          <CodeBlock
            language="tsx"
            code={`'use server'

import { permanentRedirect } from 'next/navigation'
import { revalidateTag } from 'next/cache'

export async function updateUsername(username: string, formData: FormData) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidateTag('username')
  permanentRedirect(\`/profile/\${username}\`)
}`}
          />
        </CardContent>
      </Card>

      {/* useRouter */}
      <Card>
        <CardHeader>
          <CardTitle>useRouter Hook (Client-side)</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use the <code>useRouter</code> hook to perform redirects inside
            client-side event handlers:
          </p>
          <CodeBlock
            language="tsx"
            code={`'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    <button type="button" onClick={() => router.push('/dashboard')}>
      Dashboard
    </button>
  )
}`}
          />
        </CardContent>
      </Card>

      {/* next.config.js */}
      <Card>
        <CardHeader>
          <CardTitle>Redirects in next.config.js</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use <code>redirects</code> in <code>next.config.js</code> for
            predefined redirects (basic, wildcard, etc.).
          </p>
          <CodeBlock
            language="ts"
            code={`import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/about', destination: '/', permanent: true },
      { source: '/blog/:slug', destination: '/news/:slug', permanent: true },
    ]
  },
}

export default nextConfig`}
          />
        </CardContent>
      </Card>

      {/* Middleware */}
      <Card>
        <CardHeader>
          <CardTitle>Redirects in Middleware</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Middleware lets you redirect requests based on conditions, such as
            authentication.
          </p>
          <CodeBlock
            language="ts"
            code={`import { NextResponse, NextRequest } from 'next/server'
import { authenticate } from 'auth-provider'

export function middleware(request: NextRequest) {
  const isAuthenticated = authenticate(request)

  if (isAuthenticated) return NextResponse.next()

  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: '/dashboard/:path*',
}`}
          />
        </CardContent>
      </Card>

      {/* Managing Redirects at Scale */}
      <Card>
        <CardHeader>
          <CardTitle>Managing Redirects at Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            For 1000+ redirects, Middleware with a <strong>Redirect Map</strong>{' '}
            or <strong>Bloom Filters</strong> can be used.
          </p>

          <h3 className="text-lg font-semibold mt-4">Redirect Map Example</h3>
          <CodeBlock
            language="json"
            code={`{
  "/old": { "destination": "/new", "permanent": true },
  "/blog/post-old": { "destination": "/blog/post-new", "permanent": true }
}`}
          />

          <h3 className="text-lg font-semibold mt-4">Middleware with Edge Config</h3>
          <CodeBlock
            language="ts"
            code={`import { NextResponse, NextRequest } from 'next/server'
import { get } from '@vercel/edge-config'

type RedirectEntry = { destination: string; permanent: boolean }

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const redirectData = await get(pathname)

  if (redirectData && typeof redirectData === 'string') {
    const redirectEntry: RedirectEntry = JSON.parse(redirectData)
    const statusCode = redirectEntry.permanent ? 308 : 307
    return NextResponse.redirect(redirectEntry.destination, statusCode)
  }

  return NextResponse.next()
}`}
          />

          <h3 className="text-lg font-semibold mt-4">Middleware with Bloom Filter</h3>
          <CodeBlock
            language="ts"
            code={`import { NextResponse, NextRequest } from 'next/server'
import { ScalableBloomFilter } from 'bloom-filters'
import GeneratedBloomFilter from './redirects/bloom-filter.json'

type RedirectEntry = { destination: string; permanent: boolean }
const bloomFilter = ScalableBloomFilter.fromJSON(GeneratedBloomFilter as any)

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  if (bloomFilter.has(pathname)) {
    const api = new URL(
      \`/api/redirects?pathname=\${encodeURIComponent(pathname)}\`,
      request.nextUrl.origin
    )

    const redirectData = await fetch(api)

    if (redirectData.ok) {
      const redirectEntry: RedirectEntry | undefined = await redirectData.json()
      if (redirectEntry) {
        const statusCode = redirectEntry.permanent ? 308 : 307
        return NextResponse.redirect(redirectEntry.destination, statusCode)
      }
    }
  }

  return NextResponse.next()
}`}
          />

          <h3 className="text-lg font-semibold mt-4">Route Handler Example</h3>
          <CodeBlock
            language="ts"
            code={`import { NextRequest, NextResponse } from 'next/server'
import redirects from '@/app/redirects/redirects.json'

type RedirectEntry = { destination: string; permanent: boolean }

export function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get('pathname')
  if (!pathname) return new Response('Bad Request', { status: 400 })

  const redirect = (redirects as Record<string, RedirectEntry>)[pathname]
  if (!redirect) return new Response('No redirect', { status: 400 })

  return NextResponse.json(redirect)
}`}
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default RedirectsPage
