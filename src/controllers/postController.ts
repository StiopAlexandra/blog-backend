import { Request, Response, NextFunction } from "express"
import {
	createPostService,
	updatePostService,
	deletePostService,
	getPublicPostsService,
	getPublicPostBySlugService,
	getAdminPostsService,
	getAdminPostByIdService,
	getAdminCommentsForPostService,
	getPublicCommentsForPostService,
	searchAdminPostsService,
	searchPublicPostsService,
} from "@services/postService"

export const createPost = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const post = await createPostService(req.authorId, req.body)
		return res.status(201).json(post)
	} catch (err) {
		next(err)
	}
}

export const updatePost = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const post = await updatePostService(req.authorId, req.params.id, req.body)
		return res.json(post)
	} catch (err) {
		next(err)
	}
}

export const deletePost = async (req: Request, res: Response, next: NextFunction) => {
	try {
		await deletePostService(req.authorId, req.params.id)
		res.status(204).send()
	} catch (err) {
		next(err)
	}
}

export const getPublicPosts = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const page = Number(req.query.page ?? 1)
		const limit = Number(req.query.limit ?? 10)
		const posts = await getPublicPostsService(page, limit)
		return res.json(posts)
	} catch (err) {
		next(err)
	}
}

export const getPublicPostBySlug = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const post = await getPublicPostBySlugService(req.params.slug)
		return res.json(post)
	} catch (err) {
		next(err)
	}
}

export const getAdminPosts = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const page = Number(req.query.page ?? 1)
		const limit = Number(req.query.limit ?? 10)

		const posts = await getAdminPostsService(req.authorId, page, limit)
		return res.json(posts)
	} catch (err) {
		next(err)
	}
}

export const getAdminPostById = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const post = await getAdminPostByIdService(req.authorId, req.params.id)
		return res.json(post)
	} catch (err) {
		next(err)
	}
}

export const getAdminCommentsForPost = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const page = Number(req.query.page ?? 1)
		const limit = Number(req.query.limit ?? 10)

		const comments = await getAdminCommentsForPostService(
			req.authorId,
			req.params.postId,
			page,
			limit
		)
		return res.json(comments)
	} catch (err) {
		next(err)
	}
}

export const getPublicCommentsForPost = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const page = Number(req.query.page ?? 1)
		const limit = Number(req.query.limit ?? 10)

		const result = await getPublicCommentsForPostService(req.params.postId, page, limit)

		return res.json(result)
	} catch (err) {
		next(err)
	}
}

export const searchPublicPosts = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { q } = req.query as any

		const page = Number(req.query.page ?? 1)
		const limit = Number(req.query.limit ?? 10)

		const result = await searchPublicPostsService(q, page, limit)
		return res.json(result)
	} catch (err) {
		next(err)
	}
}

export const searchAdminPosts = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { q } = req.query as any

		const page = Number(req.query.page ?? 1)
		const limit = Number(req.query.limit ?? 10)

		const result = await searchAdminPostsService(req.authorId, q, page, limit)

		return res.json(result)
	} catch (err) {
		next(err)
	}
}
