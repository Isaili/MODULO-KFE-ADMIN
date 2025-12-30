import api from './api';

export const productService = {
  // Obtener todos los productos
  getAllProducts: async () => {
    try {
      const response = await api.get('/products');
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Obtener producto por ID
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Crear producto
  createProduct: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Actualizar producto
  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error updating product ${id}:`, error);
      throw error;
    }
  },

  // Desactivar producto (soft delete) - DELETE /products/:id
  // Desactivar producto (soft delete)
  deactivateProduct: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deactivating product ${id}:`, error);
      throw error;
    }
  },

  // Eliminar permanentemente
  deleteProductPermanent: async (id) => {
    try {
      const response = await api.delete(`/products/${id}/permanent`);
      return response.data;
    } catch (error) {
      console.error(`Error permanently deleting product ${id}:`, error);
      throw error;
    }
  }
};


export default productService;