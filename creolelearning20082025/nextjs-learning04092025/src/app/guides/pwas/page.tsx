'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

// Progressive Web App (PWA) documentation page for Next.js
// Drop this file into your app (e.g. app/pwa/page.tsx)
// Make sure to install: npm i react-syntax-highlighter

export default function PWAPage() {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (text: string, id = 'code') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(id)
      setTimeout(() => setCopied(null), 1800)
    } catch (e) {
      // ignore
    }
  }

  const manifestCode = `// app/manifest.ts\nimport type { MetadataRoute } from 'next'\n\nexport default function manifest(): MetadataRoute.Manifest {\n  return {\n    name: 'Next.js PWA',\n    short_name: 'NextPWA',\n    description: 'A Progressive Web App built with Next.js',\n    start_url: '/',\n    display: 'standalone',\n    background_color: '#ffffff',\n    theme_color: '#000000',\n    icons: [\n      { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },\n      { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },\n    ],\n  }\n}`

  const pushClientCode = `// app/pwa/PushNotificationManager.tsx (client)\n'use client'\n\nimport { useEffect, useState } from 'react'\nimport { subscribeUser, unsubscribeUser, sendNotification } from '../actions'\n\nfunction urlBase64ToUint8Array(base64String: string) {\n  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)\n  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')\n  const rawData = window.atob(base64)\n  const outputArray = new Uint8Array(rawData.length)\n  for (let i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i)\n  return outputArray\n}\n\nexport function PushNotificationManager() {\n  const [isSupported, setIsSupported] = useState(false)\n  const [subscription, setSubscription] = useState<PushSubscription | null>(null)\n  const [message, setMessage] = useState('')\n\n  useEffect(() => {\n    if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window) {\n      setIsSupported(true)\n      registerServiceWorker()\n    }\n  }, [])\n\n  async function registerServiceWorker() {\n    const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })\n    const sub = await registration.pushManager.getSubscription()\n    setSubscription(sub)\n  }\n\n  async function subscribeToPush() {\n    const registration = await navigator.serviceWorker.ready\n    const sub = await registration.pushManager.subscribe({\n      userVisibleOnly: true,\n      applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!),\n    })\n    setSubscription(sub)\n    const serializedSub = JSON.parse(JSON.stringify(sub))\n    await subscribeUser(serializedSub)\n  }\n\n  async function unsubscribeFromPush() {\n    await subscription?.unsubscribe()\n    setSubscription(null)\n    await unsubscribeUser()\n  }\n\n  async function sendTestNotification() {\n    if (subscription) {\n      await sendNotification(message)\n      setMessage('')\n    }\n  }\n\n  if (!isSupported) return <p>Push notifications are not supported in this browser.</p>\n\n  return (\n    <div className=\"space-y-2\">\n      <h3 className=\"text-lg font-semibold\">Push Notifications</h3>\n      {subscription ? (\n        <>\n          <p>You are subscribed to push notifications.</p>\n          <button onClick={unsubscribeFromPush}>Unsubscribe</button>\n          <div>\n            <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder=\"Enter message\" />\n            <button onClick={sendTestNotification}>Send Test</button>\n          </div>\n        </>\n      ) : (\n        <>\n          <p>You are not subscribed to push notifications.</p>\n          <button onClick={subscribeToPush}>Subscribe</button>\n        </>\n      )}\n    </div>\n  )\n}`

  const actionsCode = `// app/actions.ts (server)\n'use server'\n\nimport webpush from 'web-push'\n\nwebpush.setVapidDetails(\n  'mailto:your-email@example.com',\n  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,\n  process.env.VAPID_PRIVATE_KEY!\n)\n\n// In production store subscriptions in a database per user\nlet subscription: PushSubscription | null = null\n\nexport async function subscribeUser(sub: PushSubscription) {\n  subscription = sub\n  // save to DB in production e.g. await db.subscriptions.create({ data: sub })\n  return { success: true }\n}\n\nexport async function unsubscribeUser() {\n  subscription = null\n  // remove from DB in production\n  return { success: true }\n}\n\nexport async function sendNotification(message: string) {\n  if (!subscription) throw new Error('No subscription available')\n  try {\n    await webpush.sendNotification(subscription, JSON.stringify({ title: 'Test Notification', body: message, icon: '/icon.png' }))\n    return { success: true }\n  } catch (error) {\n    console.error('Error sending push notification:', error)\n    return { success: false, error: 'Failed to send notification' }\n  }\n}`

  const swCode = `// public/sw.js\nself.addEventListener('push', function (event) {\n  if (event.data) {\n    const data = event.data.json()\n    const options = {\n      body: data.body,\n      icon: data.icon || '/icon.png',\n      badge: '/badge.png',\n      vibrate: [100, 50, 100],\n      data: { dateOfArrival: Date.now(), primaryKey: '2' },\n    }\n    event.waitUntil(self.registration.showNotification(data.title, options))\n  }\n})\n\nself.addEventListener('notificationclick', function (event) {\n  event.notification.close()\n  event.waitUntil(clients.openWindow('https://your-website.com'))\n})`

  const vapidCmds = `# Install web-push (globally or locally)\nnpm install -g web-push\n# Generate VAPID keys\nweb-push generate-vapid-keys\n# Save the values into your .env file:\n# NEXT_PUBLIC_VAPID_PUBLIC_KEY=...\n# VAPID_PRIVATE_KEY=...`

  const nextConfigHeaders = `// next.config.js\nmodule.exports = {\n  async headers() {\n    return [\n      {\n        source: '/(.*)',\n        headers: [\n          { key: 'X-Content-Type-Options', value: 'nosniff' },\n          { key: 'X-Frame-Options', value: 'DENY' },\n          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },\n        ],\n      },\n      {\n        source: '/sw.js',\n        headers: [\n          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },\n          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },\n          { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'" },\n        ],\n      },\n    ]\n  },\n}`

  const testingLocal = `# Testing locally (HTTPS)\n# Use the experimental https flag for local dev\nnext dev --experimental-https\n# Make sure browser notifications are enabled and you accept the permission prompt.`

  const notes = `Notes & Best Practices:\n- Store subscriptions in a database (do NOT rely on in-memory storage).\n- Generate VAPID keys and keep the private key server-only.\n- Ensure your site is served over HTTPS in production.\n- Version and update your service worker carefully; consider cache busting for sw.js.\n- Test across browsers: Chrome, Firefox, Safari (iOS install support 16.4+).\n- Consider privacy and consent UI flows before subscribing users to push.`

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">📱 Build a Progressive Web App (PWA) with Next.js</h1>
      <p className="text-muted-foreground">Complete step-by-step guide: manifest, push notifications, service worker, VAPID, security, and testing.</p>

      <Card>
        <CardHeader>
          <CardTitle>1. Create the Web App Manifest</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Create <code>app/manifest.ts</code> (or manifest.json) to define name, icons, and display behavior. Place icons in <code>/public</code>.</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(manifestCode, 'manifest')}>{copied === 'manifest' ? 'Copied' : 'Copy manifest'}</Button>
          </div>
          <ScrollArea className="h-56 rounded-md border">
            <SyntaxHighlighter language="ts" style={oneDark} className="rounded-md p-3">
              {manifestCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Implement Web Push Notifications (Overview & Client)</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Push lets you re-engage users even when they're not on your site. Below is a client-side example that registers a service worker, subscribes/unsubscribes, and sends test messages via Server Actions.</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(pushClientCode, 'pushclient')}>{copied === 'pushclient' ? 'Copied' : 'Copy client example'}</Button>
          </div>
          <ScrollArea className="h-80 rounded-md border">
            <SyntaxHighlighter language="tsx" style={oneDark} className="rounded-md p-3">
              {pushClientCode}
            </SyntaxHighlighter>
          </ScrollArea>
          <p className="text-sm mt-3 text-muted-foreground">Important: that example uses <code>process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY</code> on the client and a private VAPID key on the server.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Server Actions: subscribe / unsubscribe / send</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Server-side actions should call <code>web-push</code> and store subscriptions in a durable database (not memory) for production.</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(actionsCode, 'actions')}>{copied === 'actions' ? 'Copied' : 'Copy server actions'}</Button>
          </div>
          <ScrollArea className="h-72 rounded-md border">
            <SyntaxHighlighter language="ts" style={oneDark} className="rounded-md p-3">
              {actionsCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>4. Generate VAPID Keys</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Use the <code>web-push</code> tool to generate VAPID keys and add them to your environment variables.</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(vapidCmds, 'vapid')}>{copied === 'vapid' ? 'Copied' : 'Copy commands'}</Button>
          </div>
          <ScrollArea className="h-40 rounded-md border">
            <SyntaxHighlighter language="bash" style={oneDark} className="rounded-md p-3">
              {vapidCmds}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>5. Service Worker (public/sw.js)</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Create a service worker in <code>/public/sw.js</code> to handle push and notification clicks. Keep the service worker static and careful about caching.</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(swCode, 'sw')}>{copied === 'sw' ? 'Copied' : 'Copy service worker'}</Button>
          </div>
          <ScrollArea className="h-64 rounded-md border">
            <SyntaxHighlighter language="js" style={oneDark} className="rounded-md p-3">
              {swCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>6. Adding to Home Screen</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Make sure you have a valid manifest, HTTPS, and icons. Browsers will automatically prompt users when install criteria are met. On iOS, you may show guidance since the platform handles installs differently.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7. Testing Locally</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">To test push and install flows locally:</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(testingLocal, 'testing')}>{copied === 'testing' ? 'Copied' : 'Copy testing steps'}</Button>
          </div>
          <ScrollArea className="h-36 rounded-md border">
            <SyntaxHighlighter language="bash" style={oneDark} className="rounded-md p-3">
              {testingLocal}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>8. Securing your application</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Add security headers and specific headers for your service worker file via <code>next.config.js</code>:</p>
          <div className="flex gap-2 items-center my-3">
            <Button size="sm" onClick={() => copy(nextConfigHeaders, 'headers')}>{copied === 'headers' ? 'Copied' : 'Copy headers example'}</Button>
          </div>
          <ScrollArea className="h-64 rounded-md border">
            <SyntaxHighlighter language="js" style={oneDark} className="rounded-md p-3">
              {nextConfigHeaders}
            </SyntaxHighlighter>
          </ScrollArea>
          <p className="text-sm mt-2 text-muted-foreground">Explanation: Set CSP, ensure service worker is served with correct Content-Type and not cached, and use clickjacking & MIME protections globally.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>9. Extending your PWA & Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-2 text-sm">
            <li>Explore background sync, periodic sync, and File System Access API for extended PWA features.</li>
            <li>For static exports you must adapt Server Actions to external APIs and move headers to your host/proxy.</li>
            <li>Consider Serwist or Workbox examples for advanced offline support (note: may require webpack custom config).</li>
            <li>Always validate and authenticate push messages on the server before sending.</li>
            <li>Provide progressive enhancement and clear UX for unsupported features.</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>10. Quick checklist before shipping</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-1 text-sm">
            <li>Manifest present and icons in /public</li>
            <li>Service worker registered at /sw.js and served via HTTPS</li>
            <li>VAPID keys generated and private key only on server</li>
            <li>Subscriptions stored in database per user</li>
            <li>Security headers & CSP configured</li>
            <li>Test install and push flows across browsers</li>
          </ul>
          <div className="mt-3 text-sm text-muted-foreground">Tip: If you want, I can also add an example 'Subscribe' demo directly to this page that will attempt to register the service worker in development — say the word and I'll include it (but remember you will need VAPID keys + sw.js + HTTPS to test).</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-1 text-sm">
            <li>What PWA Can Do Today — docs and features list</li>
            <li>web-push — library & CLI for VAPID keys and push</li>
            <li>MDN — Service Worker and Push API documentation</li>
          </ul>
        </CardContent>
      </Card>

      <div className="text-sm text-muted-foreground">Install <code>react-syntax-highlighter</code> if you haven't already: <code>npm i react-syntax-highlighter</code></div>
    </div>
  )
}
