// app/actions.ts
"use server"

import { z } from "zod"

// Define validation schema
const schema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
})

// Server Action
export async function createUser(initialState: any, formData: FormData) {
  const validated = schema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
  })

  if (!validated.success) {
    return {
      message: validated.error.errors[0].message, // return first validation error
    }
  }

  // Simulate database save
  console.log("✅ User created:", validated.data)

  return {
    message: "🎉 Signup successful!",
  }
}
