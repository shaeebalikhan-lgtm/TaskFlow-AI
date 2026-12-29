import api from "./api";

const taskService = {
    getTasks: async (params = {}) => {
        const response = await api.get('/tasks', { params }); //fetches tasks, including optional search/filter parameters.
        return response.data;
    },
    createTask: async (taskData) => {
        const response = await api.post('/tasks', taskData)
        return response.data;
    },
    updateTask: async (id, taskData) => {
        const response = await api.put(`/tasks/${id}`, taskData);
        return response.data;
    },
    deleteTask: async (id) => {
        const response = await api.delete(`/tasks/${id}`);
        return response.data;
    },
    getTaskStats: async () => {
        const response = await api.get('/tasks/stats');
        return response.data;
    }

}

export default taskService;