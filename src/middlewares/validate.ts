import { NextFunction, Request, Response } from "express"
import { z } from "zod"
import { BadRequestError } from "@utils/errors"

const pick = (obj: object, keys: string[]) => {
	return keys.reduce<{ [key: string]: unknown }>((finalObj, key) => {
		if (obj && Object.hasOwnProperty.call(obj, key)) {
			finalObj[key] = obj[key as keyof typeof obj]
		}
		return finalObj
	}, {})
}

export const validateMiddleware =
	(schema: z.ZodObject<any, any>) => (req: Request, res: Response, next: NextFunction) => {
		const schemaKeys = Object.keys(schema.shape)
		const dataToValidate = pick(req, schemaKeys)
		const validationRes = schema.safeParse(dataToValidate)

		if (!validationRes.success) {
			const validationErrors = validationRes.error.issues.map(err => {
				const path = err.path.join(".")
				return { path, message: err.message }
			})
			return next(new BadRequestError("Invalid request", validationErrors))
		}

		Object.assign(req, validationRes.data)
		return next()
	}
