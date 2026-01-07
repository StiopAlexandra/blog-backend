import prisma from "@config/prisma"
import { BadRequestError, ForbiddenError, NotFoundError, UnauthorizedError } from "@utils/errors"
import { CreatePublicCommentBodyType, ReplyToCommentBodyType } from "@validations/commentValidation"

export const createPublicCommentService = async (
	postId: string,
	data: CreatePublicCommentBodyType
) => {
	const { authorName, authorEmail, content } = data
	const post = await prisma.post.findFirst({
		where: {
			id: postId,
			publishedAt: {
				not: null,
				lte: new Date(),
			},
		},
	})

	if (!post) {
		throw new NotFoundError("Post not found")
	}

	return prisma.comment.create({
		data: {
			postId,
			authorName,
			authorEmail,
			content,
		},
	})
}

export const replyToCommentService = async (
	authorId: string,
	commentId: string,
	data: ReplyToCommentBodyType
) => {
	const { content } = data
	const parent = await prisma.comment.findUnique({
		where: { id: commentId },
		include: { reply: true, post: true },
	})

	if (!parent) {
		throw new NotFoundError("Comment not found")
	}

	if (parent.reply) {
		throw new BadRequestError("Comment already has a reply")
	}

	if (parent.post.authorId !== authorId) {
		throw new ForbiddenError("Not allowed")
	}

	const author = await prisma.author.findUnique({
		where: { id: authorId },
	})

	if (!author) {
		throw new UnauthorizedError("Invalid authentication context")
	}

	return prisma.comment.create({
		data: {
			postId: parent.postId,
			parent: { connect: { id: parent.id } },
			authorName: author.firstName + " " + author.lastName,
			authorEmail: author.email,
			content,
		},
	})
}

export const deleteCommentService = async (authorId: string, commentId: string) => {
	const comment = await prisma.comment.findUnique({
		where: { id: commentId },
		include: { post: true },
	})

	if (!comment) {
		throw new NotFoundError("Comment not found")
	}

	if (comment.post.authorId !== authorId) {
		throw new ForbiddenError("Not allowed")
	}

	await prisma.comment.deleteMany({
		where: {
			OR: [{ id: commentId }, { parent: { id: commentId } }],
		},
	})
}
