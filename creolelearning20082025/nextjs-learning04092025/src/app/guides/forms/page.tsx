// app/form/page.tsx
"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useActionState } from "react"
import { createUser } from "../../actions"

// 🖌️ Syntax highlighter
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

const initialState = { message: "" }

export default function FormPage() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-8">
      {/* Overview */}

<Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Forms with Server Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            <strong>Server Actions</strong> let you handle form submissions on the server in Next.js. 
            This means you can securely process user input, validate data, and update your database 
            without needing a separate API route.
          </p>
          <ul className="list-disc list-inside">
            <li><strong>Automatic Form Handling</strong> – Forms submit directly to Server Actions.</li>
            <li><strong>Validation</strong> – Use libraries like <code>zod</code> for server-side validation.</li>
            <li><strong>Optimistic UI</strong> – Update the UI instantly with <code>useOptimistic</code>.</li>
            <li><strong>Pending States</strong> – Show loading states with <code>useActionState</code> or <code>useFormStatus</code>.</li>
          </ul>
        </CardContent>
         <CardContent className="space-y-4 text-muted-foreground">
          <p>
            In Next.js you can build forms in two ways:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Normal Next.js Form</strong> – handled on the client with <code>onSubmit</code> and API routes.</li>
            <li><strong>Server Actions Form</strong> – handled directly on the server with no API routes.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Difference Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Normal Form vs Server Action Form</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Normal Form */}
            <div>
              <h3 className="font-semibold mb-2">📝 Normal Next.js Form</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                <li>Runs on the <strong>client</strong></li>
                <li>Requires an API route (<code>/api/...)</code></li>
                <li>Manual fetch + JSON handling</li>
                <li>Extra boilerplate</li>
              </ul>
              <SyntaxHighlighter language="tsx" style={oneDark} className="rounded-md mt-2 text-sm">
{`"use client"

async function handleSubmit(e) {
  e.preventDefault()
  const formData = new FormData(e.currentTarget)
  await fetch("/api/contact", {
    method: "POST",
    body: JSON.stringify({ email: formData.get("email") }),
  })
}

<form onSubmit={handleSubmit}>
  <input name="email" type="email" />
  <button>Send</button>
</form>`}
              </SyntaxHighlighter>
            </div>

            {/* Server Action Form */}
            <div>
              <h3 className="font-semibold mb-2">⚡ Server Action Form</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                <li>Runs on the <strong>server</strong></li>
                <li>No API route needed</li>
                <li>Automatic <code>FormData</code> parsing</li>
                <li>Cleaner & more secure</li>
              </ul>
              <SyntaxHighlighter language="tsx" style={oneDark} className="rounded-md mt-2 text-sm">
{`"use client"
import { useActionState } from "react"
import { createUser } from "../actions"

const [state, formAction, pending] = 
  useActionState(createUser, { message: "" })

<form action={formAction}>
  <input name="email" type="email" required />
  <button disabled={pending}>Sign Up</button>
  <p>{state.message}</p>
</form>`}
              </SyntaxHighlighter>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Example */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">🔴 Live Signup Form Example</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your Name"
              />
            </div>

            {/* Submit */}
            <Button type="submit" disabled={pending}>
              {pending ? "Signing up..." : "Sign Up"}
            </Button>

            {/* Feedback */}
            <p aria-live="polite" className="text-sm text-red-500 mt-2">
              {state?.message}
            </p>
          </form>
        </CardContent>
      </Card>

      {/* Server Action Code */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">📄 Server Action Code</CardTitle>
        </CardHeader>
        <CardContent>
          <SyntaxHighlighter language="tsx" style={oneDark} className="rounded-md text-sm">
{`// app/actions.ts
"use server"

import { z } from "zod"

const schema = z.object({
  email: z.string().email("Invalid email"),
  name: z.string().min(2, "Name too short"),
})

export async function createUser(initialState: any, formData: FormData) {
  const validated = schema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
  })

  if (!validated.success) {
    return { message: validated.error.errors[0].message }
  }

  // Example: save to database
  console.log("✅ User created:", validated.data)

  return { message: "🎉 Signup successful!" }
}`}
          </SyntaxHighlighter>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">✅ Summary</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p><strong>Normal Form:</strong> Needs client JS + API route.</p>
          <p><strong>Server Action Form:</strong> Submits directly to the server, no API route, less boilerplate.</p>
          <p>Use <code>useActionState</code> or <code>useFormStatus</code> for loading states, and <code>zod</code> for validation.</p>
        </CardContent>
      </Card>
    </div>
  )
}
