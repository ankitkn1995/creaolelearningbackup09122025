import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { duotoneDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'

const ScriptsPage = () => {
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Loading and Optimizing Scripts in Next.js</h1>

      {/* Layout Scripts */}
      <section>
        <h2 className="text-2xl font-semibold">Layout Scripts</h2>
        <p>
          To load a third-party script for multiple routes, use the <code>next/script</code>{' '}
          component inside your layout. Next.js ensures the script loads only once, even when
          navigating between routes that share the layout.
        </p>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`import Script from 'next/script'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section>{children}</section>
      <Script src="https://example.com/script.js" />
    </>
  )
}`}
        </SyntaxHighlighter>
      </section>

      {/* Application Scripts */}
      <section>
        <h2 className="text-2xl font-semibold">Application Scripts</h2>
        <p>
          To load a script for your entire application, place it inside your root layout.
        </p>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`import Script from 'next/script'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Script src="https://example.com/script.js" />
    </html>
  )
}`}
        </SyntaxHighlighter>
      </section>

      {/* Strategy */}
      <section>
        <h2 className="text-2xl font-semibold">Script Loading Strategies</h2>
        <p>You can control when a script loads with the <code>strategy</code> prop:</p>
        <ul className="list-disc ml-6">
          <li><strong>beforeInteractive</strong>: Loads before Next.js code and hydration.</li>
          <li><strong>afterInteractive</strong> (default): Loads early but after hydration begins.</li>
          <li><strong>lazyOnload</strong>: Loads later during browser idle time.</li>
          <li><strong>worker</strong>: (experimental) Loads in a web worker via Partytown.</li>
        </ul>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`<Script src="https://example.com/script.js" strategy="lazyOnload" />`}
        </SyntaxHighlighter>
      </section>

      {/* Worker Strategy */}
      <section>
        <h2 className="text-2xl font-semibold">Offloading Scripts to a Web Worker (Experimental)</h2>
        <p>
          With the <code>worker</code> strategy, scripts run in a Web Worker using Partytown,
          keeping the main thread free. Enable it in <code>next.config.js</code>:
        </p>
        <SyntaxHighlighter language="javascript" style={duotoneDark}>
{`module.exports = {
  experimental: {
    nextScriptWorkers: true,
  },
}`}
        </SyntaxHighlighter>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`<Script src="https://example.com/script.js" strategy="worker" />`}
        </SyntaxHighlighter>
      </section>

      {/* Inline Scripts */}
      <section>
        <h2 className="text-2xl font-semibold">Inline Scripts</h2>
        <p>
          Inline scripts are supported with the <code>Script</code> component. You must provide an
          <code>id</code> for tracking.
        </p>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`<Script id="show-banner">
  {\`document.getElementById('banner').classList.remove('hidden')\`}
</Script>`}
        </SyntaxHighlighter>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`<Script
  id="show-banner"
  dangerouslySetInnerHTML={{
    __html: "document.getElementById('banner').classList.remove('hidden')",
  }}
/>`}
        </SyntaxHighlighter>
      </section>

      {/* Event Handlers */}
      <section>
        <h2 className="text-2xl font-semibold">Executing Additional Code with Event Handlers</h2>
        <p>
          Scripts support event handlers like <code>onLoad</code>, <code>onReady</code>, and{' '}
          <code>onError</code>. Remember to mark the file as a Client Component.
        </p>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`'use client'

import Script from 'next/script'

export default function Page() {
  return (
    <>
      <Script
        src="https://example.com/script.js"
        onLoad={() => console.log('Script has loaded')}
      />
    </>
  )
}`}
        </SyntaxHighlighter>
      </section>

      {/* Additional Attributes */}
      <section>
        <h2 className="text-2xl font-semibold">Additional Attributes</h2>
        <p>
          Any standard DOM attributes (like <code>nonce</code> or <code>data-*</code>) are
          automatically forwarded.
        </p>
        <SyntaxHighlighter language="tsx" style={duotoneDark}>
{`<Script
  src="https://example.com/script.js"
  id="example-script"
  nonce="XUENAJFW"
  data-test="script"
/>`}
        </SyntaxHighlighter>
      </section>
    </div>
  )
}

export default ScriptsPage