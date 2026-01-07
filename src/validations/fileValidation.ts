import { z } from "zod"

const createUploadIntent = z.object({
	body: z.object({
		name: z.string(),
		mimeType: z.string(),
		size: z.number().positive(),
	}),
})

export type CreateUploadIntentBodyType = z.infer<typeof createUploadIntent>["body"]

const completeUpload = z.object({
	params: z.object({
		id: z.string().uuid(),
	}),
})

const failUpload = z.object({
	params: z.object({
		id: z.string().uuid(),
	}),
})

export default {
	createUploadIntent,
	completeUpload,
	failUpload,
}
