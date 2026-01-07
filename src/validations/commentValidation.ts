import { z } from "zod"

const createPublicComment = z.object({
	params: z.object({
		postId: z.string().uuid(),
	}),
	body: z.object({
		authorName: z.string().min(2),
		authorEmail: z.string().email(),
		content: z.string().min(1),
	}),
})

export type CreatePublicCommentBodyType = z.infer<typeof createPublicComment>["body"]

const replyToComment = z.object({
	params: z.object({
		commentId: z.string().uuid(),
	}),
	body: z.object({
		content: z.string().min(1),
	}),
})

export type ReplyToCommentBodyType = z.infer<typeof replyToComment>["body"]

const deleteComment = z.object({
	params: z.object({
		id: z.string().uuid(),
	}),
})

export default {
	createPublicComment,
	replyToComment,
	deleteComment,
}
