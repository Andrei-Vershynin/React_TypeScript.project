import z from "zod";

export interface ErrorResponse {
	message: string;
}
export interface MessageResponse {
    message: string;
}

export interface ValidationIssue {
    path: string,
    message: string
}

export const IdParamsSchema = z.object({
    id: z.coerce.number().int().positive()
})