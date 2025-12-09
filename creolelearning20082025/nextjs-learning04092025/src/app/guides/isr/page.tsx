import React from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const codeExampleDynamic = `interface Post {
  id: string
  title: string
  content: string
}

// Next.js will invalidate the cache when a
// request comes in, at most once every 60 seconds.
export const revalidate = 60

export async function generateStaticParams() {
  const posts: Post[] = await fetch('https://api.vercel.app/blog').then((res) =>
    res.json()
  )
  return posts.map((post) => ({
    id: String(post.id),
  }))
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post: Post = await fetch(
    \`https://api.vercel.app/blog/\${id}\`
  ).then((res) => res.json())
  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </main>
  )
}`

const codeExampleList = `interface Post {
  id: string
  title: string
  content: string
}

export const revalidate = 3600 // invalidate every hour

export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts: Post[] = await data.json()
  return (
    <main>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </main>
  )
}`
const codeRevalidatePath = `"use server"

import { revalidatePath } from 'next/cache'

export async function createPost() {
  // Invalidate the cache for the /posts route
  revalidatePath('/posts')
}`
const codeRevalidateTag = `export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog', {
    next: { tags: ['posts'] },
  })
  const posts = await data.json()
  // ...
}

"use server"
import { revalidateTag } from 'next/cache'

export async function createPost() {
  // Invalidate all data tagged with 'posts'
  revalidateTag('posts')
}`

const ISRPage = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Incremental Static Regeneration (ISR)</h1>
      <p>
        ISR lets you <strong>update static content without rebuilding</strong> your
        entire site. It combines the performance of static pages with the ability
        to keep data fresh.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Why ISR?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <ul className="list-disc pl-6">
            <li>Update static content without full rebuilds</li>
            <li>Serve pre-rendered pages for speed & SEO</li>
            <li>Reduce server load</li>
            <li>Scale large content sites efficiently</li>
          </ul>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-semibold">Dynamic ISR Example</h2>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {codeExampleDynamic}
      </SyntaxHighlighter>

      <p className="text-muted-foreground">
        During <code>next build</code>, known blog posts are generated. Cached
        pages serve instantly, then regenerate in the background once the
        revalidation time passes.
      </p>

      <h2 className="text-2xl font-semibold">List Page with Time-based Revalidation</h2>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {codeExampleList}
      </SyntaxHighlighter>

      <p className="text-muted-foreground">
        Use <code>revalidate</code> to control freshness. We recommend a higher
        value (e.g. 1 hour) for efficiency. For real-time data, consider dynamic
        rendering.
      </p>

      <h2 className="text-2xl font-semibold">On-demand Revalidation</h2>
      <p>
        Instead of waiting for the timer, you can trigger regeneration manually
        after data changes.
      </p>

      <h3 className="text-xl font-medium">Using revalidatePath</h3>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {codeRevalidatePath}
      </SyntaxHighlighter>

      <h3 className="text-xl font-medium">Using revalidateTag</h3>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {codeRevalidateTag}
      </SyntaxHighlighter>

      <Card>
        <CardHeader>
          <CardTitle>Important Notes & Caveats</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-1">
            <li>ISR works only in Node.js runtime (not in static export).</li>
            <li>
              Middleware isn’t applied during ISR revalidation requests → use
              exact paths.
            </li>
            <li>
              If multiple fetches exist, the lowest revalidate time wins for the
              route.
            </li>
            <li>
              If a fetch uses <code>no-store</code> or <code>revalidate=0</code>,
              the route will render dynamically.
            </li>
            <li>
              Debug ISR locally using:
              <pre className="bg-muted p-2 rounded text-sm mt-1">
                NEXT_PRIVATE_DEBUG_CACHE=1
              </pre>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

export default ISRPage