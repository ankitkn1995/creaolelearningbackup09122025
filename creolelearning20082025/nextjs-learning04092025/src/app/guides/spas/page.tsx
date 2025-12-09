'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const SinglePage = () => {
  return (
    <div className="p-6 space-y-8">
      {/* Title */}
      <h1 className="text-4xl font-bold">Building Single-Page Applications (SPAs) in Next.js</h1>
      <p className="text-lg text-muted-foreground">
        Next.js allows you to build SPAs with **client-side routing, prefetching, and data fetching** — while still giving
        you the power of server-side features if needed.
      </p>

      {/* What is SPA */}
      <Card>
        <CardHeader>
          <CardTitle>What is a Single-Page Application?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Client-side rendering (CSR):</strong> App loads one HTML file, everything handled by JS.</li>
            <li><strong>No full-page reloads:</strong> Transitions handled in browser via DOM updates.</li>
            <li><strong>Challenges:</strong> Large JS bundles, client waterfalls, slower interactivity.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Why Next.js */}
      <Card>
        <CardHeader>
          <CardTitle>Why use Next.js for SPAs?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc ml-6 space-y-2">
            <li>Automatic **code splitting** → smaller bundles.</li>
            <li><code>next/link</code> gives **fast prefetching** for routes.</li>
            <li>Start as SPA, **progressively add server features** (RSC, Server Actions).</li>
          </ul>
        </CardContent>
      </Card>

      {/* Context Provider Example */}
      <Card>
        <CardHeader>
          <CardTitle>SPA with Context Provider</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="tsx" style={oneDark}>
{`// app/layout.tsx
import { UserProvider } from './user-provider'
import { getUser } from './user'

export default function RootLayout({ children }) {
  let userPromise = getUser() // do NOT await

  return (
    <html lang="en">
      <body>
        <UserProvider userPromise={userPromise}>{children}</UserProvider>
      </body>
    </html>
  )
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* SWR Example */}
      <Card>
        <CardHeader>
          <CardTitle>SPAs with SWR</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="tsx" style={oneDark}>
{`'use client'

import useSWR from 'swr'

export function Profile() {
  const fetcher = (url) => fetch(url).then((res) => res.json())
  const { data, error } = useSWR('/api/user', fetcher)

  if (error) return 'Failed to load'
  if (!data) return 'Loading...'
  return <div>Hello {data.name}</div>
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Client-only rendering */}
      <Card>
        <CardHeader>
          <CardTitle>Rendering Components Only in the Browser</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="tsx" style={oneDark}>
{`import dynamic from 'next/dynamic'

const ClientOnlyComponent = dynamic(() => import('./component'), {
  ssr: false,
})`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Shallow Routing */}
      <Card>
        <CardHeader>
          <CardTitle>Shallow Routing Example</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="tsx" style={oneDark}>
{`'use client'

import { useSearchParams } from 'next/navigation'

export default function SortProducts() {
  const searchParams = useSearchParams()

  function updateSorting(sortOrder: string) {
    const urlSearchParams = new URLSearchParams(searchParams.toString())
    urlSearchParams.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${urlSearchParams.toString()}\`)
  }

  return (
    <>
      <button onClick={() => updateSorting('asc')}>Sort Ascending</button>
      <button onClick={() => updateSorting('desc')}>Sort Descending</button>
    </>
  )
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Server Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Using Server Actions in Client Components</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="tsx" style={oneDark}>
{`// app/actions.ts
'use server'
export async function create() {
  console.log('Created!')
}

// app/button.tsx
'use client'
import { create } from './actions'

export function Button() {
  return <button onClick={() => create()}>Create</button>
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Static Export */}
      <Card>
        <CardHeader>
          <CardTitle>Static Export</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="ts" style={oneDark}>
{`// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
}

export default nextConfig`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>
    </div>
  )
}

export default SinglePage
