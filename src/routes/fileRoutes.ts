import { completeUpload, failUpload, uploadIntent } from "@controllers/fileController"
import { authMiddleware } from "@middlewares/auth"
import { validateMiddleware } from "@middlewares/validate"
import fileValidation from "@validations/fileValidation"
import express from "express"

const router = express.Router()

router.post(
	"/upload-intent",
	authMiddleware,
	validateMiddleware(fileValidation.createUploadIntent),
	uploadIntent
)

router.post(
	"/:id/complete",
	authMiddleware,
	validateMiddleware(fileValidation.completeUpload),
	completeUpload
)

router.post("/:id/fail", authMiddleware, validateMiddleware(fileValidation.failUpload), failUpload)

export default router
