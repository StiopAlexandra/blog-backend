import { NextFunction, Request, Response } from "express"
import { loginService, meService } from "@services/authService"
import { clearAccessTokenCookie, setAccessTokenCookie } from "@utils/cookies"
import { ACCESS_TOKEN_COOKIE_NAME } from "@utils/constants"

export const login = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { accessToken, expiresInMs } = await loginService(req.body)
		setAccessTokenCookie(res, accessToken, expiresInMs)
		return res.status(204).send()
	} catch (error) {
		next(error)
	}
}

export const me = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const author = await meService(req.authorId)
		return res.status(200).json(author)
	} catch (error) {
		next(error)
	}
}

export const logout = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const accessToken = req.cookies[ACCESS_TOKEN_COOKIE_NAME]
		if (!accessToken) {
			return res.status(401).json({ message: "Missing access token" })
		}
		clearAccessTokenCookie(res)
		return res.status(204).send()
	} catch (error) {
		next(error)
	}
}
