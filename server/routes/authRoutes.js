import { Router } from "express";
import { getMe, login, logout, register, updatePassword } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authLimiter } from "../services/rateLimit.js";

const router = Router();

router.post('/register',authLimiter, register);
router.post('/login', authLimiter,login);
router.get('/me', protect, getMe);
router.put('/change-password',authLimiter, protect, updatePassword);
router.post('/logout', protect, logout);

export default router;