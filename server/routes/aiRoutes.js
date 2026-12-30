import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { breakdownTask, generateDescriptions, generateSuggestions, getAIHistory } from "../controllers/aiController.js";

const router = Router();
router.use(protect);

router.post('/description', generateDescriptions);
router.post('/breakdown', breakdownTask);
router.post('/suggestions', generateSuggestions);
router.get('/history', getAIHistory);

export default router;

