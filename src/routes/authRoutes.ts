import express from "express"
import { login, logout, me } from "@controllers/authController"
import { validateMiddleware } from "@middlewares/validate"
import authValidation from "@validations/authValidation"
import { authMiddleware } from "@middlewares/auth"

const router = express.Router()

router.post("/login", validateMiddleware(authValidation.login), login)

router.post("/logout", authMiddleware, logout)

router.get("/me", authMiddleware, me)

export default router
