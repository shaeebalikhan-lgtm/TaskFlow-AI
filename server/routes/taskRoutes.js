import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createTask, deleteTask, getTaskById, getTasks, getTaskStats, updateTask } from "../controllers/taskController.js";

const router = Router();
// All task endpoints require authentication
router.use(protect)

router.route('/').post(createTask).get(getTasks);
router.get('/stats',getTaskStats)
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);


export default router;