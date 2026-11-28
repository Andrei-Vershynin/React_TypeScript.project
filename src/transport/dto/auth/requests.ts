import z from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email().max(256))

export const registerSchema = z.object({
	email: email,
	password: z.string().max(128).min(8)
})

export type RegisterRequest = z.infer<typeof registerSchema>

export const loginSchema = z.object({
	email: email,
	password: z.string().max(128).min(1)
})
export type LoginRequest = z.infer<typeof loginSchema>