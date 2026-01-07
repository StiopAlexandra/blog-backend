import { Request, Response, NextFunction } from "express"
import {
	createPublicCommentService,
	deleteCommentService,
	replyToCommentService,
} from "@services/commentService"

export const replyToComment = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const reply = await replyToCommentService(req.authorId, req.params.commentId, req.body)
		return res.status(201).json(reply)
	} catch (err) {
		next(err)
	}
}

export const createPublicComment = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const comment = await createPublicCommentService(req.params.postId, req.body)
		return res.status(201).json(comment)
	} catch (err) {
		next(err)
	}
}

export const deleteComment = async (req: Request, res: Response, next: NextFunction) => {
	try {
		await deleteCommentService(req.authorId, req.params.id)
		return res.status(204).send()
	} catch (err) {
		next(err)
	}
}
