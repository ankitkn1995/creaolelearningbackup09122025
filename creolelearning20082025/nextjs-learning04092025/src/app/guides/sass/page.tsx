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

const SassPage = () => {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Using Sass in Next.js</h1>
      <p className="text-muted-foreground">
        Next.js has built-in support for Sass using both <code>.scss</code> and{' '}
        <code>.sass</code> extensions. You can use Sass globally or with CSS
        Modules for component-level styling.
      </p>

      {/* Install Sass */}
      <Card>
        <CardHeader>
          <CardTitle>Install Sass</CardTitle>
        </CardHeader>
        <CardContent>
          <p>First, install the Sass package in your project:</p>
          <CodeBlock language="bash" code={`npm install --save-dev sass`} />

          <ul className="list-disc pl-6 text-sm">
            <li>
              <code>.scss</code> → SCSS syntax (recommended, CSS superset).
            </li>
            <li>
              <code>.sass</code> → Indented syntax ("Sass" style).
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Customizing Sass Options */}
      <Card>
        <CardHeader>
          <CardTitle>Customizing Sass Options</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Configure Sass using <code>sassOptions</code> in{' '}
            <code>next.config.ts</code>.
          </p>
          <CodeBlock
            language="ts"
            code={`import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: \`$var: red;\`,
  },
}

export default nextConfig`}
          />
        </CardContent>
      </Card>

      {/* Implementation */}
      <Card>
        <CardHeader>
          <CardTitle>Changing Sass Implementation</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            You can use the <code>implementation</code> option to switch Sass
            engines. By default, Next.js uses <code>sass</code>.
          </p>
          <CodeBlock
            language="ts"
            code={`import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  sassOptions: {
    implementation: 'sass-embedded',
  },
}

export default nextConfig`}
          />
        </CardContent>
      </Card>

      {/* Sass Variables */}
      <Card>
        <CardHeader>
          <CardTitle>Using Sass Variables</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Next.js supports exporting Sass variables from CSS Module files via{' '}
            <code>:export</code>. Example:
          </p>

          <h3 className="text-lg font-semibold mt-4">
            <code>app/variables.module.scss</code>
          </h3>
          <CodeBlock
            language="scss"
            code={`$primary-color: #64ff00;

:export {
  primaryColor: $primary-color;
}`}
          />

          <h3 className="text-lg font-semibold mt-4">
            <code>app/page.tsx</code>
          </h3>
          <CodeBlock
            language="tsx"
            code={`// maps to root \`/\` URL

import variables from './variables.module.scss'

export default function Page() {
  return <h1 style={{ color: variables.primaryColor }}>Hello, Next.js!</h1>
}`}
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default SassPage
