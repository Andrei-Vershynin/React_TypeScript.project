import z from "zod"

export const createProductSchema = z.object({
	name: z.string().trim().toUpperCase().min(1).max(100),
	price: z.number().positive(),
	image: z.string().toLowerCase(),
	categoryId: z.number().positive().int()
})

export type CreateProductRequest = z.infer<typeof createProductSchema>

export const productsQuerySchema = z.object({
	take: z.coerce.number().min(1).positive().int().optional(),
	categoryId: z.number().positive().int().optional(),
})

export type ProductsQuery = z.infer<typeof productsQuerySchema>