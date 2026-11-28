import { type RequestHandler, Router } from "express";
import type { UserHandler } from "../handlers/user/user.types";
import { validate } from "../middlewares/validate";
import { loginSchema, registerSchema } from "../dto/auth/requests";

export function createAuthRouter(
	handler: UserHandler,
	requireAuth: RequestHandler,
) {
	const router = Router();

	router.post("/register",validate({ body: registerSchema }), handler.register);
	router.post("/login", validate({ body: loginSchema }), handler.login);

	router.post("/refresh", handler.refresh);
	router.get("/me", requireAuth, handler.me);

	router.post("/logout", handler.logout);
	return router;
}