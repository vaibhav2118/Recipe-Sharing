import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api'
});

export const getRecipes = (params) => api.get('/recipes', { params });
export const createRecipe = (data) => api.post('/recipes', data);
export const deleteRecipe = (id) => api.delete(`/recipes/${id}`);

export default api;
