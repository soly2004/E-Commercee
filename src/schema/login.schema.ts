import * as z from 'zod';

export const defaultValues = {
  email: "",
  password: "",
}

export const loginSchema = z.object({
  email: z.email({ error: 'Invalid email' }),
  password: z.string().min(8, { error: 'Password must be at least 8 characters' })
})

export type LoginPayloadType = z.infer<typeof loginSchema>