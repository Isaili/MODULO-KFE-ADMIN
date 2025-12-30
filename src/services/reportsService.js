import api from './api';

export const reportsService = {
  // Obtener todas las ventas
  getAllSales: async () => {
    try {
      const response = await api.get('/sales');
      return response.data;
    } catch (error) {
      console.error('Error fetching sales:', error);
      throw error;
    }
  },

  // Obtener los 3 productos más vendidos
  getTopProducts: async () => {
    try {
      const response = await api.get('/reports/top-products');
      return response.data;
    } catch (error) {
      console.error('Error fetching top products:', error);
      throw error;
    }
  },

  // Obtener ventas por rango de fechas
  getProductsSold: async (startDate, endDate) => {
    try {
      const response = await api.get(`/reports/products-sold?startDate=${startDate}&endDate=${endDate}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products sold:', error);
      throw error;
    }
  },

  // Obtener gráfica de ventas por día
  getSalesChart: async () => {
    try {
      const response = await api.get('/reports/sales-chart');
      return response.data;
    } catch (error) {
      console.error('Error fetching sales chart:', error);
      throw error;
    }
  }
};

export default reportsService;