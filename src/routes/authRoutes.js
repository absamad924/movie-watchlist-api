import {Router} from "express";
import { logout, register, resetPassword } from "../controllers/authController.js";
import { login } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();


router.post('/register', register);
router.post('/login', login );
router.post('/logout', logout );
router.put('/reset-password/:id', authMiddleware, resetPassword)

export default router; 