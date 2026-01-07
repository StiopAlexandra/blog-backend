import bcrypt from "bcryptjs"
import prisma from "@config/prisma"

import { NotFoundError, BadRequestError } from "@utils/errors"
import { type LoginUserType } from "@validations/authValidation"
import config from "@config/env"
import { generateToken } from "@utils/token"

export const loginService = async (data: LoginUserType) => {
	const { email, password } = data

	const author = await prisma.author.findUnique({
		where: { email },
	})
	if (!author) {
		throw new NotFoundError("Invalid email")
	}

	const isPasswordValid = await bcrypt.compare(password, author.passwordHash!)
	if (!isPasswordValid) {
		throw new BadRequestError("Invalid password")
	}

	const accessToken = generateToken(author.id)
	const expiresInMs = 1000 * 60 * config.JWT_ACCESS_EXPIRATION_MINUTES

	return {
		accessToken,
		expiresInMs,
	}
}

export const meService = async (authorId: string) => {
	const author = await prisma.author.findUnique({
		where: { id: authorId },
		select: {
			id: true,
			email: true,
			firstName: true,
			lastName: true,
		},
	})

	if (!author) {
		throw new NotFoundError("User not found")
	}

	return author
}
