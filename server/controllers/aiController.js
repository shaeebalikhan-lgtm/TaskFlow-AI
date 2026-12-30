

import AIHistory from "../models/AIHistory.model.js";
import { breakdownTask as createBreakdown, generateDescription as createDescription, generateSuggestions as createSuggestions } from "../services/aiService.js";
import { breakdownValidator, descriptionValidator, suggestionsValidator } from "../validators/aiValidator.js"



// GENERATE DESCRIPTION
export const generateDescriptions = async (req, res, next) => {
    try {
        const { title } = descriptionValidator.parse(req.body);
        const result = await createDescription(title);
        console.log("result:", result)
        await AIHistory.create({
            user: req.user._id,
            feature: "description",
            input: title,
            result: { description: result.description },
            provider: result.provider,
        })
        res.status(200).json({
            success: true,
            ...result,
        });
    }
    catch (error) {
        next(error)
    }
}

// BREAK DOWN TASK

export const breakdownTask = async (req, res, next) => {
    try {
        const { title } = breakdownValidator.parse(req.body);
        const result = await createBreakdown(title);

        await AIHistory.create({
            user: req.user._id,
            feature: "breakdown",
            input: title,
            result: { subtasks: result.subtasks },
            provider: result.provider,
        })
        res.status(200).json({
            success: true,
            ...result,
        });
    }
    catch (error) {
        next(error)
    }
}

// GENERATE PRODUCTIVITY SUGGESTIONS

export const generateSuggestions = async (req, res, next) => {
    try {
        const { goals } = suggestionsValidator.parse(req.body);
        const result = await createSuggestions(goals);

        await AIHistory.create({
            user: req.user._id,
            feature: "suggestions",
            input: goals,
            result: { suggestions: result.suggestions },
            provider: result.provider,
        })
        res.status(200).json({
            success: true,
            ...result,
        });
    }
    catch (error) {
        next(error)
    }
}

// GET USER'S AI HISTORY

export const getAIHistory = async (req, res, next) => {
    try {
        const history = await AIHistory.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30);
        return res.status(200).json({
            success: true,
            history,
        })
    } catch (error) {
        next(error)
    }
}