import { Router } from "express";
import type { CategoryHandlers } from "../handlers/category/category.types";
import { validate } from "../middlewares/validate";
import { createCategorySchema } from "../dto/category/requests";
import { IdParamsSchema } from "../dto/common";

export function createCategoryRouter(handlers: CategoryHandlers) {
	const router = Router();
	router.get("/", handlers.getCategories);
	router.get("/:id", validate({ params: IdParamsSchema }), handlers.getCategoryById);
	router.post("/", validate({ body: createCategorySchema }), handlers.createCategory);
	return router;
}