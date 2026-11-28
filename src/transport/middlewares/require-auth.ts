import type { RequestHandler } from "express";

export function createRequireAuth(tokens: { verifyAccessToken(token: string): any }): RequestHandler {
	return (req, res, next) => {
		const token = req.cookies?.accessToken;

		if (typeof token !== "string") {
			res.status(401).json({
				message: "Unauthorized",
			});
			return;
		}
		try {
			const userId = tokens.verifyAccessToken(token);
			res.locals.userId = userId;
			next();
		} catch {
			res.status(401).json({
				message: "Unauthorized",
			});
		}
	};
}