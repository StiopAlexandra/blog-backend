import { Router } from "express"
import { validateMiddleware } from "@middlewares/validate"
import postValidation from "@validations/postValidation"
import {
	getPublicPosts,
	getPublicPostBySlug,
	getPublicCommentsForPost,
	searchPublicPosts,
} from "@controllers/postController"
import commentValidation from "@validations/commentValidation"
import { createPublicComment } from "@controllers/commentController"

const router = Router()

router.get("/search", validateMiddleware(postValidation.searchPosts), searchPublicPosts)

router.get("/", validateMiddleware(postValidation.getPosts), getPublicPosts)

router.get("/:slug", validateMiddleware(postValidation.getPostBySlug), getPublicPostBySlug)

router.get(
	"/:postId/comments",
	validateMiddleware(postValidation.getPostComments),
	getPublicCommentsForPost
)

router.post(
	"/:postId/comments",
	validateMiddleware(commentValidation.createPublicComment),
	createPublicComment
)

export default router
