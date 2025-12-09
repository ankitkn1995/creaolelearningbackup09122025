'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

// Full, self-contained documentation page about environment variables in Next.js.
// Drop this file into your app (for example: app/env/page.tsx) and open /env.

export default function EnvironmentVariablesPage() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (text: string, key = 'code') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 2000)
    } catch (e) {
      // ignore
    }
  }

  // --- Code examples shown on the page ---
  const envExample = `# .env\nDB_HOST=localhost\nDB_USER=myuser\nDB_PASS=mypassword`

  const multilineExample = `# .env (multiline example)\nPRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIICXQIBAAKBgQ...\n...\n-----END RSA PRIVATE KEY-----"\n\n# or with explicit \n sequences\nPRIVATE_KEY_ESCAPED="-----BEGIN RSA PRIVATE KEY-----\\nMIICXQIBAAKBgQ...\\n-----END RSA PRIVATE KEY-----\\n"`

  const serverUsageExample = `// app/api/route.ts (or any server file)\nexport async function GET() {\n  const db = await myDB.connect({\n    host: process.env.DB_HOST,\n    username: process.env.DB_USER,\n    password: process.env.DB_PASS,\n  })\n\n  // use server-only env variables here (not exposed to client)\n  return new Response('ok')\n}`

  const clientUsageExample = `// client component (only use NEXT_PUBLIC_ vars)\nexport default function ClientExample() {\n  return (\n    <div>\n      Analytics id: {process.env.NEXT_PUBLIC_ANALYTICS_ID} \n      {/* This value is inlined at build time if NEXT_PUBLIC_ is set */}\n    </div>\n  )\n}`

  const dynamicLookupNotInlined = `// NOT inlined at build-time — avoid dynamic lookups for NEXT_PUBLIC_\nconst varName = 'NEXT_PUBLIC_ANALYTICS_ID'\n// This will NOT be replaced during build: process.env[varName]`

  const loadEnvConfigExample = `// envConfig.ts (for tools outside Next runtime)\nimport { loadEnvConfig } from '@next/env'\nconst projectDir = process.cwd()\nloadEnvConfig(projectDir)\n\n// Now process.env will contain your .env values (useful for ORM config or tests)`

  const nextConfigExample = `// next.config.js\nmodule.exports = {\n  // reading process.env at build time is allowed\n  env: {\n    CUSTOM_BUILD_VAR: process.env.CUSTOM_BUILD_VAR,\n  },\n}`

  const runtimeServerComponentExample = `// app/page.tsx (Server Component)\nexport default async function Page() {\n  // When this route opts into dynamic rendering, process.env.MY_VALUE is evaluated at runtime\n  const value = process.env.MY_VALUE\n  return <div>{value}</div>\n}`

  const testEnvExample = `# .env.test\nTEST_DB=sqlite://:memory:`

  const loadOrder = `Environment variable load order (first match wins):\n1) process.env (explicitly set in the environment)\n2) .env.$(NODE_ENV).local\n3) .env.local (not loaded when NODE_ENV=test)\n4) .env.$(NODE_ENV)\n5) .env\n\nNotes: NODE_ENV can be production, development, or test.`

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">🔐 Environment Variables in Next.js — Complete Guide</h1>

      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Next.js has built-in support for environment variables loaded from <code>.env</code> files. Server-only
            variables (no special prefix) are available only on the Node.js side. To expose a value to the browser,
            prefix it with <code>NEXT_PUBLIC_</code> (these values are inlined at build time).
          </p>

          <ul className="list-disc pl-6 mt-4 text-sm">
            <li><strong>.env files:</strong> store local secrets (should be gitignored).</li>
            <li><strong>NEXT_PUBLIC_ prefix:</strong> inline values into client bundles at build time.</li>
            <li><strong>@next/env:</strong> load env variables for tools outside the Next runtime (ORMs, tests).</li>
            <li><strong>Load order:</strong> Next.js checks multiple .env files — more specific files override defaults.</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>.env files & format</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Place <code>.env*</code> files in your project root (not in <code>/src</code>). Typical files:
          </p>
          <ul className="list-disc pl-6 mt-2 text-sm">
            <li><code>.env</code> — defaults for all environments</li>
            <li><code>.env.local</code> — local overrides (gitignored)</li>
            <li><code>.env.development</code>, <code>.env.production</code> — env-specific defaults</li>
            <li><code>.env.test</code> — defaults for tests (used when NODE_ENV=test)</li>
          </ul>

          <div className="mt-4">
            <div className="flex gap-2 items-center mb-2">
              <strong className="text-sm">Example (.env)</strong>
              <Button size="sm" onClick={() => copy(envExample, 'env')}>{copied === 'env' ? 'Copied' : 'Copy'}</Button>
            </div>
            <ScrollArea className="h-40 rounded-md border">
              <SyntaxHighlighter language="bash" style={oneDark} className="rounded-md">
                {envExample}
              </SyntaxHighlighter>
            </ScrollArea>

            <div className="flex gap-2 items-center mt-4 mb-2">
              <strong className="text-sm">Multiline secrets</strong>
              <Button size="sm" onClick={() => copy(multilineExample, 'multiline')}>{copied === 'multiline' ? 'Copied' : 'Copy'}</Button>
            </div>
            <ScrollArea className="h-48 rounded-md border">
              <SyntaxHighlighter language="bash" style={oneDark} className="rounded-md">
                {multilineExample}
              </SyntaxHighlighter>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Server vs Client variable usage</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Environment variables without <code>NEXT_PUBLIC_</code> are server-only. Do not try to read them from client-side
            code — they won't exist there. If you need a value available in the browser, add the <code>NEXT_PUBLIC_</code>
            prefix, but be aware it will be bundled into your client JS at build time (not secure).
          </p>

          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex gap-2 items-center mb-2">
                <strong className="text-sm">Server example</strong>
                <Button size="sm" onClick={() => copy(serverUsageExample, 'server')}>{copied === 'server' ? 'Copied' : 'Copy'}</Button>
              </div>
              <ScrollArea className="h-40 rounded-md border">
                <SyntaxHighlighter language="ts" style={oneDark} className="rounded-md">
                  {serverUsageExample}
                </SyntaxHighlighter>
              </ScrollArea>
            </div>

            <div>
              <div className="flex gap-2 items-center mb-2">
                <strong className="text-sm">Client example (NEXT_PUBLIC_)</strong>
                <Button size="sm" onClick={() => copy(clientUsageExample, 'client')}>{copied === 'client' ? 'Copied' : 'Copy'}</Button>
              </div>
              <ScrollArea className="h-40 rounded-md border">
                <SyntaxHighlighter language="tsx" style={oneDark} className="rounded-md">
                  {clientUsageExample}
                </SyntaxHighlighter>
              </ScrollArea>
            </div>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            <p><strong>Important:</strong> dynamic lookups like <code>process.env[varName]</code> are <em>not</em> inlined at build-time — avoid relying on those for values you expect to be replaced. See the example below.</p>
            <div className="mt-2 flex gap-2 items-center">
              <Button size="sm" onClick={() => copy(dynamicLookupNotInlined, 'dynamic')}>{copied === 'dynamic' ? 'Copied' : 'Copy'}</Button>
            </div>
            <ScrollArea className="h-28 rounded-md border mt-2">
              <SyntaxHighlighter language="ts" style={oneDark} className="rounded-md">
                {dynamicLookupNotInlined}
              </SyntaxHighlighter>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>@next/env & loading env outside Next</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            If you need to load .env values in tools outside the Next runtime (for example, an ORM config, Jest setup, or a CLI),
            use <code>@next/env</code> and <code>loadEnvConfig</code>. This matches Next.js behaviour for loading .env files.
          </p>

          <div className="mt-4 flex gap-2 items-center">
            <Button size="sm" onClick={() => copy(loadEnvConfigExample, 'envcfg')}>{copied === 'envcfg' ? 'Copied' : 'Copy'}</Button>
          </div>
          <ScrollArea className="h-28 rounded-md border mt-2">
            <SyntaxHighlighter language="ts" style={oneDark} className="rounded-md">
              {loadEnvConfigExample}
            </SyntaxHighlighter>
          </ScrollArea>

          <p className="text-sm mt-3 text-muted-foreground">You can then import this file at the top of your ORM or test config to ensure env is loaded.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Build-time vs Runtime</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            <strong>Build-time:</strong> <code>NEXT_PUBLIC_</code> variables are inlined into the client bundle during <code>next build</code>.
            After building, changing the environment won't affect the already-built bundle. This is important when building once and
            deploying the same artifact to multiple environments.
          </p>

          <p className="text-sm text-muted-foreground mt-2">
            <strong>Runtime:</strong> Server-only env variables (no prefix) are read from process.env at runtime. If a route opts
            into dynamic rendering, server components can read process.env values on each request.
          </p>

          <div className="mt-4">
            <div className="flex gap-2 items-center mb-2">
              <strong className="text-sm">Runtime example (server component)</strong>
              <Button size="sm" onClick={() => copy(runtimeServerComponentExample, 'runtime')}>{copied === 'runtime' ? 'Copied' : 'Copy'}</Button>
            </div>
            <ScrollArea className="h-28 rounded-md border">
              <SyntaxHighlighter language="tsx" style={oneDark} className="rounded-md">
                {runtimeServerComponentExample}
              </SyntaxHighlighter>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Testing & Load Order</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">When running tests, Next.js does not load <code>.env.local</code>. Use <code>.env.test</code> for test defaults.</p>

          <div className="mt-3">
            <div className="flex gap-2 items-center mb-2">
              <strong className="text-sm">Example (.env.test)</strong>
              <Button size="sm" onClick={() => copy(testEnvExample, 'test')}>{copied === 'test' ? 'Copied' : 'Copy'}</Button>
            </div>
            <ScrollArea className="h-20 rounded-md border">
              <SyntaxHighlighter language="bash" style={oneDark} className="rounded-md">
                {testEnvExample}
              </SyntaxHighlighter>
            </ScrollArea>
          </div>

          <div className="mt-4">
            <strong className="text-sm">Load order (first match wins)</strong>
            <ScrollArea className="h-36 rounded-md border mt-2">
              <SyntaxHighlighter language="text" style={oneDark} className="rounded-md">
                {loadOrder}
              </SyntaxHighlighter>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security & Practical Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
            <li>Always add <code>.env*</code> to <code>.gitignore</code> to avoid committing secrets.</li>
            <li>Only export values to the client with <code>NEXT_PUBLIC_</code> when they are safe to be public.</li>
            <li>For deployments (Vercel, Netlify, etc.) use the provider's secret management / environment settings rather than
              committing <code>.env</code> files.</li>
            <li>If you need runtime-config that differs per deployment but you build once, consider serving runtime values via an
              authenticated server endpoint instead of NEXT_PUBLIC_ inlined vars.</li>
            <li>Use <code>@next/env</code> for consistent env loading in tests and non-Next processes.</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Extras & Helpful Examples</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Small extras you may find useful:</p>
          <div className="mt-3">
            <div className="flex gap-2 items-center mb-2">
              <strong className="text-sm">next.config.js example</strong>
              <Button size="sm" onClick={() => copy(nextConfigExample, 'nextcfg')}>{copied === 'nextcfg' ? 'Copied' : 'Copy'}</Button>
            </div>
            <ScrollArea className="h-32 rounded-md border">
              <SyntaxHighlighter language="js" style={oneDark} className="rounded-md">
                {nextConfigExample}
              </SyntaxHighlighter>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">Tip: Install the syntax highlighter if you haven't: <code>npm i react-syntax-highlighter</code></div>
    </div>
  )
}
