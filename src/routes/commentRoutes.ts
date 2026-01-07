import { Router } from "express"
import { validateMiddleware } from "@middlewares/validate"
import { authMiddleware } from "@middlewares/auth"
import commentValidation from "@validations/commentValidation"
import { deleteComment, replyToComment } from "@controllers/commentController"

const router = Router()

router.post(
	"/:commentId/reply",
	authMiddleware,
	validateMiddleware(commentValidation.replyToComment),
	replyToComment
)

router.delete(
	"/:id",
	authMiddleware,
	validateMiddleware(commentValidation.deleteComment),
	deleteComment
)

export default router
