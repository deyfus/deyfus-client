import { z } from "zod"

export const forgotPasswordSchema = z.object({
  email: z.string().email("Email inválido").min(1, "El email es requerido")
})

export type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>