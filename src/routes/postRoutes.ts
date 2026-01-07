import { Router } from "express"
import { validateMiddleware } from "@middlewares/validate"
import postValidation from "@validations/postValidation"
import {
	createPost,
	updatePost,
	deletePost,
	getAdminPosts,
	getAdminPostById,
	getAdminCommentsForPost,
	searchAdminPosts,
} from "@controllers/postController"
import { authMiddleware } from "@middlewares/auth"

const router = Router()

router.get(
	"/search",
	authMiddleware,
	validateMiddleware(postValidation.searchPosts),
	searchAdminPosts
)

router.get("/", authMiddleware, validateMiddleware(postValidation.getPosts), getAdminPosts)

router.get("/:id", authMiddleware, validateMiddleware(postValidation.getPostById), getAdminPostById)

router.get(
	"/:postId/comments",
	authMiddleware,
	validateMiddleware(postValidation.getPostComments),
	getAdminCommentsForPost
)

router.post("/", authMiddleware, validateMiddleware(postValidation.createPost), createPost)

router.put("/:id", authMiddleware, validateMiddleware(postValidation.updatePost), updatePost)

router.delete("/:id", authMiddleware, validateMiddleware(postValidation.deletePost), deletePost)

export default router
