import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Light as SyntaxHighlighter } from "react-syntax-highlighter"
import ts from "react-syntax-highlighter/dist/esm/languages/hljs/typescript"
import { atomOneLight } from "react-syntax-highlighter/dist/esm/styles/hljs"

SyntaxHighlighter.registerLanguage("typescript", ts)

const PrefetchingPage = () => {
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Prefetching in Next.js</h1>
      <p className="text-base">
        Prefetching makes navigating between different routes in your application
        feel instant. Next.js intelligently prefetches by default using the
        <code>&lt;Link&gt;</code> component.
      </p>

      {/* How Prefetching Works */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">How does prefetching work?</h2>
          <p>
            When navigating between routes, the browser requests assets like HTML
            and JavaScript. Prefetching loads these ahead of time, so by the time
            you click a link, resources are already cached and navigation feels
            instant.
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Static routes</strong> → Fully prefetched.</li>
            <li><strong>Dynamic routes</strong> → Not prefetched by default (unless <code>loading.js</code> is present).</li>
          </ul>
        </CardContent>
      </Card>

      {/* Automatic Prefetch */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Automatic Prefetch</h2>
          <p>
            In production, Next.js automatically prefetches routes linked with
            <code>&lt;Link&gt;</code>.
          </p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`import Link from 'next/link'
 
export default function NavLink() {
  return <Link href="/about">About</Link>
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Manual Prefetch */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Manual Prefetch</h2>
          <p>
            Use <code>router.prefetch()</code> to prefetch routes outside the
            viewport or based on user actions.
          </p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`'use client'

import { useRouter } from 'next/navigation'

const router = useRouter()
router.prefetch('/pricing')`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Hover-triggered Prefetch */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Hover-triggered Prefetch</h2>
          <p>
            Instead of prefetching on viewport, trigger prefetch only when users
            hover over a link.
          </p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`'use client'
 
import Link from 'next/link'
import { useState } from 'react'
 
export function HoverPrefetchLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [active, setActive] = useState(false)
 
  return (
    <Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() => setActive(true)}
    >
      {children}
    </Link>
  )
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Extending or Ejecting Link */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Extending or Ejecting Link</h2>
          <p>
            You can extend <code>&lt;Link&gt;</code> or use <code>useRouter</code>
            to implement custom prefetch strategies.
          </p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`'use client'
 
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
 
function ManualPrefetchLink({ href, children }: { href: string; children: React.ReactNode }) {
  const router = useRouter()
 
  useEffect(() => {
    let cancelled = false
    const poll = () => {
      if (!cancelled) router.prefetch(href, { onInvalidate: poll })
    }
    poll()
    return () => {
      cancelled = true
    }
  }, [href, router])
 
  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault()
        router.push(href)
      }}
    >
      {children}
    </a>
  )
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Disabled Prefetch */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Disabled Prefetch</h2>
          <p>
            To disable prefetching entirely, set <code>prefetch=&#123;false&#125;</code>.
          </p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`'use client'
 
import Link, { LinkProps } from 'next/link'
 
function NoPrefetchLink({ prefetch, ...rest }: LinkProps & { children: React.ReactNode }) {
  return <Link {...rest} prefetch={false} />
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Troubleshooting */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Troubleshooting</h2>
          <p className="font-medium">Avoid side-effects during prefetch</p>
          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`// Bad: runs during prefetch
import { trackPageView } from '@/lib/analytics'
 
export default function Layout({ children }: { children: React.ReactNode }) {
  trackPageView() // runs too early!
  return <div>{children}</div>
}`}
          </SyntaxHighlighter>

          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`// Good: move into a Client Component
'use client'
import { useEffect } from 'react'
import { trackPageView } from '@/lib/analytics'
 
export function AnalyticsTracker() {
  useEffect(() => {
    trackPageView()
  }, [])
  return null
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Preventing Too Many Prefetches */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Preventing Too Many Prefetches</h2>
          <p>
            Prefetching every link can cause unnecessary resource usage (e.g.
            infinite scroll lists). Disable or defer prefetch for such cases.
          </p>

          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`// Disable prefetch
<Link prefetch={false} href={\`/blog/\${post.id}\`}>
  {post.title}
</Link>`}
          </SyntaxHighlighter>

          <SyntaxHighlighter language="typescript" style={atomOneLight}>
            {`// Defer until hover
'use client'
import Link from 'next/link'
import { useState } from 'react'
 
export function HoverPrefetchLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [active, setActive] = useState(false)
 
  return (
    <Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() => setActive(true)}
    >
      {children}
    </Link>
  )
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>
    </div>
  )
}

export default PrefetchingPage