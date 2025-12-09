import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { WebVitals } from '../../_components/web-vitals'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism'

const AnalyticsPage = () => {
  const webVitalsCode = `'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    console.log(metric) // Logs metrics in the console

    // Example: send metrics to your server
    const body = JSON.stringify(metric)
    const url = '/api/analytics'

    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, body)
    } else {
      fetch(url, { body, method: 'POST', keepalive: true })
    }
  })
}`

  const layoutCode = `import { WebVitals } from './_components/web-vitals'

export default function Layout({ children }) {
  return (
    <html>
      <body>
        <WebVitals />
        {children}
      </body>
    </html>
  )
}`

  const instrumentationCode = `// instrumentation-client.ts

console.log('Analytics initialized')

window.addEventListener('error', (event) => {
  console.error('Error captured:', event.error)
  // send to your tracking service
})`

  return (
    <div className="space-y-8 max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold">📊 Next.js Analytics Guide</h1>
      <p className="text-gray-700">
        Analytics in Next.js is about tracking how real users experience your website. It includes:
      </p>
      <ul className="list-disc pl-6 space-y-1 text-gray-700">
        <li>
          <strong>Performance:</strong> how fast your site loads (FCP, LCP, TTFB)
        </li>
        <li>
          <strong>User interactions:</strong> how quickly the page responds when users click (FID, INP)
        </li>
        <li>
          <strong>Stability:</strong> whether the layout jumps around (CLS)
        </li>
        <li>
          <strong>Errors:</strong> JavaScript errors in the browser
        </li>
      </ul>

      <Card>
        <CardHeader>
          <CardTitle>🔹 Option 1: Vercel Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            If you host your site on Vercel, you can turn on <strong>Vercel Web Analytics</strong>. 
            Metrics are automatically collected and visualized in a dashboard with zero code setup.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>🔹 Option 2: Build Your Own Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            If you want full control (sending metrics to Google Analytics, your own API, or another tool), you can use the <code>useReportWebVitals</code> hook.
          </p>
          <h3 className="font-semibold mt-4">Step 1: Web Vitals Component</h3>
          <ScrollArea className="h-60 mt-2">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {webVitalsCode}
            </SyntaxHighlighter>
          </ScrollArea>

          <h3 className="font-semibold mt-4">Step 2: Add to Root Layout</h3>
          <ScrollArea className="h-60 mt-2">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {layoutCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>🔹 Option 3: Instrumentation for Global Setup</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            If you want to initialize analytics tools or track errors before your app loads, create an <code>instrumentation-client.ts</code> file:
          </p>
          <ScrollArea className="h-60 mt-2">
            <SyntaxHighlighter language="ts" style={dracula}>
              {instrumentationCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>✅ Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            <li>Just want stats? → Use Vercel Analytics (zero setup)</li>
            <li>Want control? → Use <code>useReportWebVitals</code> to collect metrics and send them to your backend</li>
            <li>Want advanced tracking (errors, sessions)? → Use <code>instrumentation-client.ts</code></li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

export default AnalyticsPage
