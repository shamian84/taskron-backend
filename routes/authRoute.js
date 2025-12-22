import { register, login } from "../controllers/authController.js";
import express from "express";
import { registerSchema } from "../dto/Register.dto.js";
import { loginSchema } from "../dto/Login.dto.js";
import validateDto from "../middlewares/validateDto.js";

const router = express.Router();

router.post("/register", validateDto(registerSchema), register);
router.post("/login", validateDto(loginSchema), login);

export default router;
