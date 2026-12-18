import { Task } from "../models/Task.model.js"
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
    } catch(error){
        next(error)
    }
}

// DELETE TASK

export const deleteTask = async(req,res,next)=>{
    try{
    const task = await Task.findOneAndDelete(
        {
            _id:req.params.id,
            user:req.user._id
        }
    );
    if(!task){
        return res.status(404).json({
            status:false,
            message:"Task not found"
        })
    };

    return res.status(200).json({
        success:true,
        message:"Task deleted successfully"
    })
    }catch(error){
        next(error)
    }
}