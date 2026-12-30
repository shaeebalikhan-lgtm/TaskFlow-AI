
import api from "./api";

const aiService = {
    generateDescription: async (title) => {
        const response = await api.post("/ai/description", { title });
        return response.data;
    },

    breakdownTask: async (title) => {
        const response = await api.post("/ai/breakdown", { title });
        return response.data;
    },

    generateSuggestions: async (goals) => {
        const response = await api.post("/ai/suggestions", { goals });
        return response.data;
    },

    getHistory: async () => {
        const response = await api.get("/ai/history");
        return response.data;
    },
};

export default aiService;
