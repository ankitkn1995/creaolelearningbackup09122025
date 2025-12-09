import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { duotoneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";

const StaticExportPage = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Static Export in Next.js</h1>
      <p>
        Next.js allows you to create a <strong>static export</strong> of your
        application, turning it into a fast, portable static site. This means
        your app can be hosted on any static server (e.g., Netlify, Vercel,
        Nginx).
      </p>

      {/* Configuration */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Configuration</h2>
          <p>
            Enable static export by setting <code>output: 'export'</code> in
            <code> next.config.js</code>:
          </p>
          <SyntaxHighlighter language="javascript" style={duotoneDark}>
            {`/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // trailingSlash: true, // optional
  // skipTrailingSlashRedirect: true, // optional
  // distDir: 'dist', // optional custom directory
}

module.exports = nextConfig;`}
          </SyntaxHighlighter>
          <p>
            After running <code>next build</code>, an <code>out</code> folder is
            created with HTML, CSS, and JS assets.
          </p>
        </CardContent>
      </Card>

      {/* Server Components */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Server Components</h2>
          <p>
            Server Components are pre-rendered at build time and exported as
            static HTML + payloads.
          </p>
          <SyntaxHighlighter language="typescript" style={duotoneDark}>
            {`export default async function Page() {
  const res = await fetch('https://api.example.com/...');
  const data = await res.json();
  return <main>{data.title}</main>;
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Client Components */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Client Components</h2>
          <p>
            Use libraries like <code>SWR</code> for client-side data fetching.
          </p>
          <SyntaxHighlighter language="typescript" style={duotoneDark}>
            {`'use client';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Page() {
  const { data, error } = useSWR('https://jsonplaceholder.typicode.com/posts/1', fetcher);
  if (error) return 'Failed to load';
  if (!data) return 'Loading...';
  return <div>{data.title}</div>;
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Image Optimization */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Image Optimization</h2>
          <p>
            Use a <strong>custom loader</strong> when exporting images:
          </p>
          <SyntaxHighlighter language="javascript" style={duotoneDark}>
            {`// next.config.js
const nextConfig = {
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: './my-loader.ts',
  },
};
module.exports = nextConfig;`}
          </SyntaxHighlighter>

          <SyntaxHighlighter language="typescript" style={duotoneDark}>
            {`// my-loader.ts
export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`];
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(',')}\${src}\`;
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Route Handlers */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Route Handlers</h2>
          <p>
            Only <code>GET</code> is supported. Example:
          </p>
          <SyntaxHighlighter language="typescript" style={duotoneDark}>
            {`// app/data.json/route.ts
export async function GET() {
  return Response.json({ name: 'Lee' });
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Browser APIs */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Browser APIs</h2>
          <p>
            Access browser APIs safely inside <code>useEffect</code> in client
            components:
          </p>
          <SyntaxHighlighter language="typescript" style={duotoneDark}>
            {`'use client';
import { useEffect } from 'react';

export default function ClientComponent() {
  useEffect(() => {
    console.log(window.innerHeight);
  }, []);
  return <div>Client Component</div>;
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Unsupported Features */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Unsupported Features</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Dynamic Routes without <code>generateStaticParams()</code></li>
            <li>Route Handlers relying on Request</li>
            <li>Cookies, Rewrites, Redirects, Headers, Middleware</li>
            <li>ISR, Draft Mode, Server Actions</li>
            <li>Default <code>next/image</code> loader</li>
          </ul>
        </CardContent>
      </Card>

      {/* Deployment */}
      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-xl font-semibold">Deployment</h2>
          <p>
            The <code>out</code> folder can be deployed to any static host. Example
            Nginx config:
          </p>
          <SyntaxHighlighter language="nginx" style={duotoneDark}>
            {`server {
  listen 80;
  server_name acme.com;
  root /var/www/out;

  location / {
    try_files $uri $uri.html $uri/ =404;
  }

  location /blog/ {
    rewrite ^/blog/(.*)$ /blog/$1.html break;
  }

  error_page 404 /404.html;
  location = /404.html { internal; }
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>
    </div>
  );
};

export default StaticExportPage;