import {
	completeUploadService,
	createUploadIntentService,
	failUploadService,
} from "@services/fileService"
import { NextFunction, Response, Request } from "express"

export const uploadIntent = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const result = await createUploadIntentService(req.authorId, req.body)
		return res.json(result)
	} catch (error) {
		next(error)
	}
}

export const completeUpload = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const result = await completeUploadService(req.authorId, req.params.id)
		return res.json(result)
	} catch (error) {
		next(error)
	}
}

export const failUpload = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const result = await failUploadService(req.authorId, req.params.id)
		return res.json(result)
	} catch (error) {
		next(error)
	}
}
