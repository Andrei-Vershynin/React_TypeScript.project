import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import type { Router } from "express";
import type { Config } from "./config";
import { createContainer } from "./container";
import { ROUTES } from "./shared/constants/routers";

export function createApp(config: Config) {
	const { routers } = createContainer(config) as ReturnType<typeof createContainer> & {
		routers: {
			productRouter: Router;
			categoryRouter: Router;
			authRouter: Router;
		};
	};
	const app = express();
	app.use(
		cors({
			origin: "http://localhost:5173",
			credentials: true,
		}),
	);
	app.use(cookieParser());
	app.use(express.json());

	app.use(ROUTES.PRODUCTS, routers.productRouter);
	app.use(ROUTES.CATEGORIES, routers.categoryRouter);
	app.use(ROUTES.AUTH, routers.authRouter);

	return app;
}