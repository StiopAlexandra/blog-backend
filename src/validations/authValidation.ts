import { z } from "zod"

const login = z.object({
	body: z.object({
		email: z.string().email(),
		password: z.string().min(8),
	}),
})

export type LoginUserType = z.infer<typeof login>["body"]

export default {
	login,
}
