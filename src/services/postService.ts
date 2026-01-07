import prisma from "@config/prisma"
import slugify from "slugify"
import { Prisma } from "@prisma/client"
import { BadRequestError, ForbiddenError, NotFoundError } from "@utils/errors"
import { CreatePostBodyType, UpdatePostBodyType } from "@validations/postValidation"
import { generateUniqueSlug } from "@utils/slug"

export const createPostService = async (authorId: string, data: CreatePostBodyType) => {
	const slug = await generateUniqueSlug(data.title)
	let coverImageId: string | undefined

	if (data.coverImageId) {
		const image = await prisma.image.findUnique({
			where: { id: data.coverImageId },
		})

		if (!image) {
			throw new BadRequestError("Cover image not found")
		}

		if (image.authorId !== authorId) {
			throw new ForbiddenError("You cannot use this image")
		}

		if (image.status !== "UPLOADED") {
			throw new BadRequestError("Image upload not completed")
		}

		coverImageId = image.id
	}

	return prisma.post.create({
		data: {
			title: data.title,
			slug,
			content: data.content,
			authorId,
			coverImageId,
		},
	})
}

export const updatePostService = async (
	authorId: string,
	postId: string,
	data: UpdatePostBodyType
) => {
	const post = await prisma.post.findUnique({ where: { id: postId } })
	if (!post) throw new NotFoundError("Post not found")

	if (post.authorId !== authorId) {
		throw new ForbiddenError("Not allowed")
	}

	let coverImageId = post.coverImageId

	if (data.coverImageId !== undefined) {
		if (data.coverImageId === null) {
			coverImageId = null
		} else {
			const image = await prisma.image.findUnique({
				where: { id: data.coverImageId },
			})

			if (!image) throw new BadRequestError("Cover image not found")
			if (image.authorId !== authorId) throw new ForbiddenError("Invalid image")
			if (image.status !== "UPLOADED") {
				throw new BadRequestError("Image upload not completed")
			}

			coverImageId = image.id
		}
	}

	return prisma.post.update({
		where: { id: postId },
		data: {
			...(data.title && {
				title: data.title,
				slug: slugify(data.title, { lower: true, strict: true }),
			}),
			...(data.content && {
				content: data.content,
			}),
			...(data.publishedAt !== undefined && {
				publishedAt: data.publishedAt,
			}),
			...(data.coverImageId && {
				coverImageId,
			}),
		},
	})
}

export const deletePostService = async (authorId: string, postId: string) => {
	const post = await prisma.post.findUnique({ where: { id: postId } })
	if (!post) throw new NotFoundError("Post not found")

	if (post.authorId !== authorId) {
		throw new ForbiddenError("Not allowed")
	}

	await prisma.post.delete({ where: { id: postId } })
}

export const getPublicPostsService = async (page = 1, limit = 10) => {
	const skip = (page - 1) * limit

	const where = {
		publishedAt: {
			not: null,
			lte: new Date(),
		},
	}

	const [posts, total] = await Promise.all([
		prisma.post.findMany({
			where,
			orderBy: { publishedAt: "desc" },
			skip,
			take: limit,
			select: {
				id: true,
				title: true,
				slug: true,
				publishedAt: true,
				createdAt: true,
				coverImage: {
					select: {
						url: true,
						name: true,
					},
				},
				author: {
					select: {
						firstName: true,
						lastName: true,
					},
				},
			},
		}),
		prisma.post.count({ where }),
	])

	return {
		data: posts,
		pagination: {
			page,
			limit,
			total,
			pages: Math.ceil(total / limit),
		},
	}
}

export const getPublicPostBySlugService = async (slug: string) => {
	const post = await prisma.post.findFirst({
		where: {
			slug,
			publishedAt: {
				not: null,
				lte: new Date(),
			},
		},
		select: {
			id: true,
			title: true,
			slug: true,
			content: true,
			publishedAt: true,
			createdAt: true,
			coverImage: {
				select: {
					url: true,
					name: true,
				},
			},
			author: {
				select: {
					firstName: true,
					lastName: true,
				},
			},
		},
	})

	if (!post) {
		throw new NotFoundError("Post not found")
	}

	return post
}

export const getAdminPostsService = async (authorId: string, page = 1, limit = 20) => {
	const skip = (page - 1) * limit

	const [posts, total] = await Promise.all([
		prisma.post.findMany({
			where: { authorId },
			orderBy: { createdAt: "desc" },
			skip,
			take: limit,
			select: {
				id: true,
				title: true,
				slug: true,
				publishedAt: true,
				createdAt: true,
				updatedAt: true,
				coverImageId: true,
				_count: {
					select: {
						comments: true,
					},
				},
			},
		}),
		prisma.post.count({
			where: { authorId },
		}),
	])

	return {
		data: posts,
		pagination: {
			page,
			limit,
			total,
			pages: Math.ceil(total / limit),
		},
	}
}

export const getAdminPostByIdService = async (authorId: string, postId: string) => {
	const post = await prisma.post.findUnique({
		where: { id: postId },
		include: {
			coverImage: {
				select: {
					id: true,
					url: true,
					name: true,
				},
			},
		},
	})

	if (!post) {
		throw new NotFoundError("Post not found")
	}

	if (post.authorId !== authorId) {
		throw new ForbiddenError("Not allowed")
	}

	return post
}

export const getAdminCommentsForPostService = async (
	authorId: string,
	postId: string,
	page = 1,
	limit = 20
) => {
	const post = await prisma.post.findUnique({
		where: { id: postId },
	})

	if (!post) {
		throw new NotFoundError("Post not found")
	}

	if (post.authorId !== authorId) {
		throw new ForbiddenError("Not allowed")
	}

	const skip = (page - 1) * limit

	const [comments, total] = await Promise.all([
		prisma.comment.findMany({
			where: { postId, parent: null },
			orderBy: { createdAt: "asc" },
			skip,
			take: limit,
			include: {
				reply: true,
			},
		}),
		prisma.comment.count({
			where: { postId },
		}),
	])

	return {
		data: comments,
		pagination: {
			page,
			limit,
			total,
			pages: Math.ceil(total / limit),
		},
	}
}

export const getPublicCommentsForPostService = async (postId: string, page = 1, limit = 10) => {
	const skip = (page - 1) * limit

	const [comments, total] = await Promise.all([
		prisma.comment.findMany({
			where: {
				postId,
				parent: null,
			},
			orderBy: { createdAt: "desc" },
			skip,
			take: limit,
			include: {
				reply: true,
			},
		}),
		prisma.comment.count({
			where: {
				postId,
				parent: null,
			},
		}),
	])

	return {
		data: comments,
		pagination: {
			page,
			limit,
			total,
			pages: Math.ceil(total / limit),
		},
	}
}

export const searchPublicPostsService = async (q: string, page = 1, limit = 10) => {
	const skip = (page - 1) * limit

	const where: Prisma.PostWhereInput = {
		publishedAt: {
			not: null,
			lte: new Date(),
		},
		OR: [{ title: { contains: q, mode: "insensitive" } }],
	}

	const [posts, total] = await Promise.all([
		prisma.post.findMany({
			where,
			skip,
			take: limit,
			orderBy: { publishedAt: "desc" },
			select: {
				id: true,
				title: true,
				slug: true,
				publishedAt: true,
				coverImage: {
					select: {
						url: true,
						name: true,
					},
				},
				author: {
					select: {
						firstName: true,
						lastName: true,
					},
				},
			},
		}),
		prisma.post.count({ where }),
	])

	return {
		data: posts,
		pagination: {
			page,
			limit,
			total,
			pages: Math.ceil(total / limit),
		},
	}
}

export const searchAdminPostsService = async (
	authorId: string,
	q: string,
	page = 1,
	limit = 20
) => {
	const skip = (page - 1) * limit

	const where: Prisma.PostWhereInput = {
		authorId,
		OR: [{ title: { contains: q, mode: "insensitive" } }],
	}

	const [posts, total] = await Promise.all([
		prisma.post.findMany({
			where,
			skip,
			take: limit,
			orderBy: { updatedAt: "desc" },
			select: {
				id: true,
				title: true,
				slug: true,
				publishedAt: true,
				updatedAt: true,
				_count: {
					select: {
						comments: true,
					},
				},
			},
		}),
		prisma.post.count({ where }),
	])

	return {
		data: posts,
		pagination: {
			page,
			limit,
			total,
			pages: Math.ceil(total / limit),
		},
	}
}
