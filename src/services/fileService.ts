import { PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import prisma from "@config/prisma"
import config from "@config/env"
import { makePublicUrl, makeS3Key, s3 } from "@config/s3"
import { NotFoundError } from "@utils/errors"
import { CreateUploadIntentBodyType } from "@validations/fileValidation"

export const createUploadIntentService = async (
	authorId: string,
	data: CreateUploadIntentBodyType
) => {
	const { name, mimeType, size } = data
	const image = await prisma.image.create({
		data: {
			name,
			size,
			mimeType,
			authorId,
			status: "PENDING",
			key: "",
			url: "",
		},
	})

	const key = makeS3Key(authorId, image.id)
	const url = makePublicUrl(key)

	const updatedImage = await prisma.image.update({
		where: { id: image.id },
		data: { key, url },
	})

	const command = new PutObjectCommand({
		Bucket: config.S3_BUCKET,
		Key: key,
		ContentType: mimeType,
		Metadata: { originalName: name },
	})

	const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 60 * 10 })

	return {
		image: updatedImage,
		uploadUrl,
	}
}

export const completeUploadService = async (authorId: string, fileId: string) => {
	let image = await prisma.image.findUnique({ where: { id: fileId } })
	if (!image || image.authorId !== authorId) {
		throw new NotFoundError("File not found")
	}
	try {
		await s3.send(new HeadObjectCommand({ Bucket: config.S3_BUCKET, Key: image.key }))
	} catch {
		throw new NotFoundError("File not found in storage")
	}

	return await prisma.image.update({
		where: { id: fileId },
		data: { status: "UPLOADED" },
	})
}

export const failUploadService = async (authorId: string, fileId: string) => {
	let image = await prisma.image.findUnique({ where: { id: fileId } })
	if (!image || image.authorId !== authorId) {
		throw new NotFoundError("File not found")
	}

	return await prisma.image.update({
		where: { id: fileId },
		data: { status: "FAILED" },
	})
}
