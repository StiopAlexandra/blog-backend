import { z } from "zod"
import dotenv from "dotenv"

dotenv.config()

const envSchema = z.object({
	PORT: z.string(),
	CSR_BASE_URL: z.string(),
	SSR_BASE_URL: z.string(),
	ADMIN_BASE_URL: z.string(),
	API_BASE_URL: z.string(),
	DATABASE_URL: z.string(),
	NODE_ENV: z.enum(["development", "production", "test"]),

	JWT_SECRET: z.string(),
	JWT_ACCESS_EXPIRATION_MINUTES: z.string().transform(Number),

	S3_BUCKET: z.string(),
	S3_REGION: z.string(),
	S3_ACCESS_KEY: z.string(),
	S3_SECRET_KEY: z.string(),
})

const env = envSchema.parse(process.env)

export type Config = z.infer<typeof envSchema>

const config: Config = {
	PORT: env.PORT,
	CSR_BASE_URL: env.CSR_BASE_URL,
	SSR_BASE_URL: env.SSR_BASE_URL,
	ADMIN_BASE_URL: env.ADMIN_BASE_URL,
	API_BASE_URL: env.API_BASE_URL,
	DATABASE_URL: env.DATABASE_URL,
	NODE_ENV: env.NODE_ENV,

	JWT_SECRET: env.JWT_SECRET,
	JWT_ACCESS_EXPIRATION_MINUTES: env.JWT_ACCESS_EXPIRATION_MINUTES,

	S3_BUCKET: env.S3_BUCKET,
	S3_REGION: env.S3_REGION,
	S3_ACCESS_KEY: env.S3_ACCESS_KEY,
	S3_SECRET_KEY: env.S3_SECRET_KEY,
}

export default config
