import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data);
    
    if (error.response) {
      
      switch (error.response.status) {
        case 401:
          
          console.error('No autorizado');
          break;
        case 404:
          
          console.error('Recurso no encontrado');
          break;
        case 500:
         
          console.error('Error interno del servidor');
          break;
        default:
          console.error('Error desconocido:', error.response.status);
      }
    } else if (error.request) {

      console.error('No se recibió respuesta del servidor');
    } else {
    
      console.error('Error al configurar la solicitud:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export const productAPI = {
  getAllProducts: () => api.get('/products'),
  getProductById: (id) => api.get(`/products/${id}`),
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  deleteProductPermanent: (id) => api.delete(`/products/${id}/permanent`),
};

export const reportsAPI = {
  getAllSales: () => api.get('/sales'),
  getTopProducts: () => api.get('/reports/top-products'),
  getProductsSold: (startDate, endDate) => 
    api.get(`/reports/products-sold?startDate=${startDate}&endDate=${endDate}`),
  getSalesChart: () => api.get('/reports/sales-chart'),
};


export default api;