import { Router } from "express";
import type { ProductHandler } from "../handlers/product/product.types.js";
import { validate } from "../middlewares/validate.js";
import { createProductSchema, productsQuerySchema } from "../dto/product/requests.js";
import { IdParamsSchema } from "../dto/common.js";

export function createProductRouter(handler: ProductHandler) {
	const productRouter = Router();

	productRouter.get("/", validate({ query: productsQuerySchema }) ,handler.getAllProducts);
	productRouter.get("/:id", validate({ params: IdParamsSchema}), handler.getProductById);
	productRouter.post("/", validate({ body: createProductSchema }), handler.createProduct);

	return productRouter;
}