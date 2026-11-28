import type { Response } from "express";
import type { UserService } from "../services/user/user.types";
import { AUTH_COOKIE } from "../shared/constants/auth";

export function setUserCookies(res: Response, tokens: UserService) {
	res.cookie(AUTH_COOKIE.accessToken, tokens.accessToken, {
		httpOnly: true,
		sameSite: "lax",
		maxAge: 15 * 60 * 1000,
		path: "/",
	});
	res.cookie(AUTH_COOKIE.refreshToken, tokens.refreshToken, {
		httpOnly: true,
		sameSite: "lax",
		maxAge: 7 * 24 * 60 * 60 * 1000,
		path: "/auth",
	});
}

export function clearAuthCookies(res: Response) {
	res.clearCookie(AUTH_COOKIE.accessToken, {
		httpOnly: true,
		sameSite: "lax",
		path: "/",
	});
	res.clearCookie(AUTH_COOKIE.refreshToken, {
		httpOnly: true,
		sameSite: "lax",
		path: "/auth",
	});
}