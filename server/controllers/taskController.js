import { Task } from "../models/Task.model.js"
import { validateObjectId } from "../utils/validateObjectId.js";
import { taskSchema, updateTaskSchema } from "../validators/taskValidator.js"


// CREATE TASK 
export const createTask = async (req, res, next) => {
    try {
        const validateData = taskSchema.parse(req.body)
        const task = await Task.create({
            ...validateData,
            user: req.user._id,
        });
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        })
    } catch (error) {
        next(error)
    }
}

// GET ALL TASKS FOR LOGGED-IN USER

export const getTasks = async (req, res, next) => {
    try {
        const { search, status, priority, sort = 'newest' } = req.query;

        const filter = { user: req.user._id };

        if (status && status !== "all") {
            filter.status = status
        }
        if (priority && priority !== "all") {
            filter.priority = priority;
        }
        if (search) {
            const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { title: { $regex: safeSearch, $options: "i" } }, // match in title
                { description: { $regex: safeSearch, $options: "i" } }, // OR match in description
            ];
        }

        const sortOptions = {
            newest: { createdAt: -1 },
            oldest: { createdAt: 1 },
            deadline: { dueDate: 1 }
        }
        const tasks = await Task.find(filter).sort(sortOptions[sort] || sortOptions.newest);

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks,
        });
    } catch (error) {
        next(error)
    }
}

// GET ONE TASK

export const getTaskById = async (req, res, next) => {
    try {
        console,log(await validateObjectId(req.params.id))
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!task) {
            return res.status(404).json({
                status: false,
                message: "Task not found"
            })
        }
        return res.status(200).json({ success: true, task });
    } catch (error) {
        next(error)
    }
}

// UPDATE TASK 

export const updateTask = async (req, res, next) => {
    try {
        await validateObjectId(req.params.id)
        const validateData = updateTaskSchema.parse(req.body);

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                $set: validateData
            },
            {
                new: true,
                runValidators: true
            }
        )
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task,
        });
    } catch (error) {
        next(error)
    }
}

// DELETE TASK

export const deleteTask = async (req, res, next) => {
    try {
        await validateObjectId(req.params.id)
        const task = await Task.findOneAndDelete(
            {
                _id: req.params.id,
                user: req.user._id
            }
        );
        if (!task) {
            return res.status(404).json({
                status: false,
                message: "Task not found"
            })
        };

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}


// Purpose: It calculates statistics for the currently authenticated user.

export const getTaskStats = async (req, res, next) => {
    try {
        const userId = req.user._id;
        // Get current date
        const now = new Date();

        // Calculate all statistics in parallel
        const [
            totalTasks,
            completedTasks,
            pendingTasks,
            inProgressTasks,
            overdueTasks,
            highPriorityTasks,
            mediumPriorityTasks,
            lowPriorityTasks,] = await Promise.all([
                Task.countDocuments({ user: userId }),
                Task.countDocuments({ user: userId, status: "completed" }),
                Task.countDocuments({ user: userId, status: "pending" }),
                Task.countDocuments({ user: userId, status: "in-progress" }),
                Task.countDocuments({
                    user: userId,
                    status: { $ne: "completed" },      // includes "pending" and "in-progress"
                    dueDate: { $lt: now, $ne: null },   // has a deadline and it is before `now`
                }),
                Task.countDocuments({user:userId,priority:'high'}),
                Task.countDocuments({user:userId,priority:'medium'}),
                Task.countDocuments({user:userId,priority:'low'}),
            ])

            const completionRate = totalTasks ? Math.round((completedTasks/totalTasks)*100) : 0 ;

            return res.status(200).json({
                stats:{
                    totalTasks,
                    completedTasks,
                    inProgressTasks,
                    pendingTasks,
                    overdueTasks,
                    completionRate,

                    priority:{
                        high:highPriorityTasks,
                        medium:mediumPriorityTasks,
                        low:lowPriorityTasks
                    }
                }
            })
    }
    catch (error) {
        next(error)
    }
}