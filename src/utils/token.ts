import jwt from "jsonwebtoken"
import config from "@config/env"

export const generateToken = (id: string): string => {
	const payload = { authorId: id }

	return jwt.sign(payload, config.JWT_SECRET, {
		expiresIn: `${config.JWT_ACCESS_EXPIRATION_MINUTES}m`,
	})
}
