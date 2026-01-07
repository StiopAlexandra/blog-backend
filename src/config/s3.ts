import { S3Client } from "@aws-sdk/client-s3"
import config from "@config/env"

export const s3 = new S3Client({
	region: config.S3_REGION,
	credentials: {
		accessKeyId: config.S3_ACCESS_KEY,
		secretAccessKey: config.S3_SECRET_KEY,
	},
})

export const makeS3Key = (userId: string, fileId: string, d = new Date()) => {
	const yyyy = d.getFullYear()
	const mm = String(d.getMonth() + 1).padStart(2, "0")
	const datePath = `${yyyy}/${mm}`
	return `u_${userId}/${datePath}/${fileId}`
}

export const makePublicUrl = (key: string) => {
	return `https://${config.S3_BUCKET}.s3.${config.S3_REGION}.amazonaws.com/${key}`
}
