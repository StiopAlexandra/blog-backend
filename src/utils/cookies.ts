import { Response } from "express"
import config from "@config/env"
import { ACCESS_TOKEN_COOKIE_NAME } from "@utils/constants"

export const setAccessTokenCookie = (res: Response, accessToken: string, expiresInMs: number) => {
	res.cookie(ACCESS_TOKEN_COOKIE_NAME, accessToken, {
		httpOnly: true,
		secure: config.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: expiresInMs,
	})
}

export const clearAccessTokenCookie = (res: Response) => {
	res.clearCookie(ACCESS_TOKEN_COOKIE_NAME)
}
