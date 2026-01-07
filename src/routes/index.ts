import { Router } from "express"
import authRoutes from "./authRoutes"
import postRoutes from "./postRoutes"
import fileRoutes from "./fileRoutes"
import publicRoutes from "./publicRoutes"
import adminCommentRoutes from "./commentRoutes"

export const routes = Router()

routes.get("/health", (_, res) => {
	res.json({ status: "ok" })
})

routes.use("/auth", authRoutes)
routes.use("/posts", postRoutes)
routes.use("/comments", adminCommentRoutes)
routes.use("/files", fileRoutes)
routes.use("/public/posts", publicRoutes)
