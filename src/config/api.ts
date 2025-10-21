// Configuración de la API
const API_BASE_URL = 'http://localhost:3000/api'; // Asegúrate de que el puerto coincida con tu backend

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    // Añade más endpoints según sea necesario
  },
  // Puedes añadir más categorías de endpoints aquí
};

export default API_ENDPOINTS;
