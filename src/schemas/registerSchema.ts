import { z } from "zod"

export const registerSchema = z.object({
  // ...campos de registro...
})

export type RegisterForm = z.infer<typeof registerSchema>