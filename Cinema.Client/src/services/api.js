import axios from 'axios';


const API_URL = 'http://localhost:5053/api'; 

const api = axios.create({
  baseURL: API_URL,
});


export const movieService = {
  getAllMovies: async (city = '', search = '') => {
    const response = await api.get('/movies', {
      params: { city, search }
    });
    return response.data;
  },
  
  getMovieById: async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  }
};


export const cinemaService = {
  getCinemasByCity: async (city) => {
    const response = await api.get('/cinemas', {
      params: { city } 
    });
    return response.data;
  }
};

export default api;