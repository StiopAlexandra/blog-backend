import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import config from "./config/env"
import { routes } from "./routes"
import { errorHandler } from "@middlewares/errorHandler"

export const app = express()

app.use(
	cors({
		origin: [config.CSR_BASE_URL, config.SSR_BASE_URL, config.ADMIN_BASE_URL],
		credentials: true,
	})
)

app.use(express.json())
app.use(cookieParser())

app.use("/api", routes)

app.use(errorHandler)
