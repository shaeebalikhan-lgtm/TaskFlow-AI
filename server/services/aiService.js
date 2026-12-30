import OpenAI from "openai";

const getClient = () => {
    return process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;
};

// Extract JSON safely from the model response

const parseAIJson = (text) => {
    const cleaned = text
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();

    return JSON.parse(cleaned);
};


// Call the real AI provider

const callAI = async (instructions, input) => {
    const client = getClient();
    if (!client) {
        throw new Error("AI_API_KEY_MISSING");
    }
    const response = await client.responses.create({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
        instructions,
        input,
    })
    return parseAIJson(response.output_text);
}

// Use mock responses when no API key is configured

const runWithFallback = async (instructions, input, mockData) => {

    if (!getClient()) {
        return {
            ...mockData,
            provider: "mock"
        };
    }

    try {
        const result = await callAI(instructions, input);
        return {
            ...result,
            provider: "openai"
        };
    } catch (error) {
        if (process.env.AI_MOCK_FALLBACK === 'true') {
            console.error("AI provider failed; using mock response:", error.message);
            return {
                ...mockData,
                provider: "mock",
            };
        }

        throw error;
    }
}


// FEATURE 1: Generate task description
export const generateDescription = async (title) => {
    return runWithFallback(
        "Generate a clear, useful task description. Return only valid JSON with one string field named description.",
        `Task title: ${title}`,
        {
            description: `Complete ${title}. Define the required work, identify the expected outcome, and verify that the task is finished successfully.`,
        }
    );
};

// FEATURE 2: Break a large task into subtasks
export const breakdownTask = async (title) => {
    return runWithFallback(
        "Break the given task into 4 to 7 practical, sequential subtasks. Return only valid JSON with an array field named subtasks. Each item must have title and description string fields.",
        `Main task: ${title}`,
        {
            subtasks: [
                {
                    title: `Plan ${title}`,
                    description: "Define the scope, requirements and expected outcome.",
                },
                {
                    title: "Prepare the project",
                    description: "Set up the tools, environment and project structure.",
                },
                {
                    title: "Implement the main functionality",
                    description: "Build the core features required for the task.",
                },
                {
                    title: "Test the implementation",
                    description: "Check the functionality and resolve any errors.",
                },
                {
                    title: "Review and complete",
                    description: "Review the result and finalize the work.",
                },
            ],
        }
    );
};

// FEATURE 3: Productivity suggestions
export const generateSuggestions = async (goals) => {
    return runWithFallback(
        "Give 3 to 5 practical productivity suggestions based on the user's goals. Return only valid JSON with an array field named suggestions containing strings.",
        `User's goals: ${goals}`,
        {
            suggestions: [
                "Break large goals into smaller tasks.",
                "Complete high-priority work before low-priority work.",
                "Set realistic deadlines for important tasks.",
                "Review pending tasks at the beginning of each day.",
            ],
        }
    );
};