import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import config from "@config/env"
import { UnauthorizedError } from "@utils/errors"
import { ACCESS_TOKEN_COOKIE_NAME } from "@utils/constants"

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
	try {
		const token = req.cookies[ACCESS_TOKEN_COOKIE_NAME]

		if (!token) {
			return next(new UnauthorizedError("No token provided"))
		}

		const decoded = jwt.verify(token, config.JWT_SECRET) as {
			authorId: string
		}

		req.authorId = decoded.authorId

		return next()
	} catch (error) {
		if (error instanceof jwt.TokenExpiredError) {
			return next(new UnauthorizedError("Token has expired"))
		} else {
			return next(new UnauthorizedError("Invalid token"))
		}
	}
}
