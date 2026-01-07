import { NextFunction, Request, Response } from "express"
import { AppError } from "@utils/errors"

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
	if (err instanceof AppError) {
		res
			.status(err.statusCode)
			.json({ message: err.message, ...(err.errors && { errors: err.errors }) })
	} else {
		res.status(500).json({ message: err.message || "Internal server error" })
	}
}
