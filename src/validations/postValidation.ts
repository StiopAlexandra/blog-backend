import { z } from "zod"

const createPost = z.object({
	body: z.object({
		title: z.string().min(3),
		content: z.string().min(10),
		coverImageId: z.string().uuid().optional(),
	}),
})

export type CreatePostBodyType = z.infer<typeof createPost>["body"]

const updatePost = z.object({
	body: z.object({
		title: z.string().min(3).optional(),
		content: z.string().min(10).optional(),
		coverImageId: z.string().uuid().optional(),
		publishedAt: z.coerce.date().nullable().optional(),
	}),
	params: z.object({
		id: z.string().uuid(),
	}),
})

export type UpdatePostBodyType = z.infer<typeof updatePost>["body"]

const getPostBySlug = z.object({
	params: z.object({
		slug: z.string(),
	}),
})

const getPostById = z.object({
	params: z.object({
		id: z.string().uuid(),
	}),
})

const getPostComments = z.object({
	params: z.object({
		postId: z.string().uuid(),
	}),
	query: z
		.object({
			page: z
				.string()
				.optional()
				.transform(v => (v ? Number(v) : 1))
				.refine(v => v > 0, { message: "Page must be > 0" }),

			limit: z
				.string()
				.optional()
				.transform(v => (v ? Number(v) : 10))
				.refine(v => v > 0 && v <= 100, {
					message: "Limit must be between 1 and 100",
				}),
		})
		.optional(),
})

const deletePost = z.object({
	params: z.object({
		id: z.string().uuid(),
	}),
})

const getPosts = z.object({
	query: z
		.object({
			page: z
				.string()
				.optional()
				.transform(v => (v ? Number(v) : 1))
				.refine(v => v > 0, { message: "Page must be > 0" }),

			limit: z
				.string()
				.optional()
				.transform(v => (v ? Number(v) : 10))
				.refine(v => v > 0 && v <= 50, {
					message: "Limit must be between 1 and 50",
				}),
		})
		.optional(),
})

export const searchPosts = z.object({
	query: z
		.object({
			q: z.string().min(1, "Search query is required"),
			page: z
				.string()
				.optional()
				.transform(v => (v ? Number(v) : 1))
				.refine(v => v > 0, { message: "Page must be > 0" }),
			limit: z
				.string()
				.optional()
				.transform(v => (v ? Number(v) : 10))
				.refine(v => v > 0 && v <= 50, {
					message: "Limit must be between 1 and 50",
				}),
		})
		.optional(),
})

export default {
	createPost,
	updatePost,
	getPostById,
	getPostBySlug,
	deletePost,
	getPostComments,
	getPosts,
	searchPosts,
}
