import React, { useState, useEffect } from 'react';
import ProductList from '../components/Product/ProductList';
import ProductForm from '../components/Product/ProductForm';
import ProductDetail from '../components/Product/ProductDetail';
import { productService } from '../services/productService';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      console.log('Respuesta de productos:', response);
      setProducts(response.data || response);
    } catch (error) {
      console.error('Error fetching products:', error);
      alert('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    try {
      await productService.createProduct(productData);
      alert('Producto creado exitosamente');
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Error al crear producto');
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      await productService.updateProduct(selectedProduct._id, productData);
      alert('Producto actualizado exitosamente');
      setShowForm(false);
      setSelectedProduct(null);
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Error al actualizar producto');
    }
  };

  const handleViewProduct = async (id) => {
    try {
      const response = await productService.getProductById(id);
      console.log('Respuesta de producto individual:', response);
      setCurrentProduct(response.data || response);
      setShowDetail(true);
    } catch (error) {
      console.error('Error fetching product:', error);
      alert('Error al cargar producto');
    }
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = async (id, name, permanent = false) => {
    const message = permanent 
      ? `¿Estás seguro de que quieres ELIMINAR PERMANENTEMENTE "${name}"?\n\n⚠️ Esta acción NO se puede deshacer.`
      : `¿Estás seguro de que quieres DESACTIVAR "${name}"?\n\nEl producto dejará de estar disponible pero podrás reactivarlo luego.`;
    
    if (window.confirm(message)) {
      try {
        if (permanent) {
          console.log('Intentando eliminar permanentemente:', id);
          await productService.deleteProductPermanent(id);
          alert('Producto eliminado permanentemente');
        } else {
          console.log('Intentando desactivar:', id);
          await productService.deactivateProduct(id);
          alert('Producto desactivado correctamente');
        }
        fetchProducts();
        if (showDetail && currentProduct?._id === id) {
          setShowDetail(false);
        }
      } catch (error) {
        console.error('Error deleting product:', error);
        alert(`Error al ${permanent ? 'eliminar' : 'desactivar'} producto`);
      }
    }
  };

  const handleOpenDeleteModal = (id, name) => {
    setProductToDelete({ id, name });
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  const handleConfirmDelete = (permanent) => {
    if (productToDelete) {
      handleDeleteProduct(productToDelete.id, productToDelete.name, permanent);
      handleCloseDeleteModal();
    }
  };

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Gestión de Productos</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            setSelectedProduct(null);
            setShowForm(true);
          }}
        >
          + Nuevo Producto
        </button>
      </div>

      {loading ? (
        <div className="loading">Cargando productos...</div>
      ) : showForm ? (
        <ProductForm
          product={selectedProduct}
          onSubmit={selectedProduct ? handleUpdateProduct : handleCreateProduct}
          onCancel={() => {
            setShowForm(false);
            setSelectedProduct(null);
          }}
        />
      ) : showDetail ? (
        <ProductDetail
          product={currentProduct}
          onClose={() => setShowDetail(false)}
          onEdit={handleEditProduct}
          onDelete={() => handleOpenDeleteModal(currentProduct._id, currentProduct.name)}
        />
      ) : (
        <ProductList
          products={products}
          onEdit={handleEditProduct}
          onDelete={(id, name) => handleOpenDeleteModal(id, name)}
          onView={handleViewProduct}
        />
      )}

      {/* Modal de confirmación de eliminación */}
      {showDeleteModal && productToDelete && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Confirmar Eliminación</h3>
              <button className="close-btn" onClick={handleCloseDeleteModal}>×</button>
            </div>
            <div className="modal-body">
              <p>¿Qué acción deseas realizar con el producto <strong>"{productToDelete.name}"</strong>?</p>
              
              <div className="delete-options">
                <button 
                  className="btn btn-warning"
                  onClick={() => handleConfirmDelete(false)}
                >
                  Desactivar Temporalmente
                  <small>El producto dejará de estar disponible pero se puede reactivar</small>
                </button>
                
                <button 
                  className="btn btn-danger"
                  onClick={() => handleConfirmDelete(true)}
                >
                  Eliminar Permanentemente
                  <small>⚠️ Esta acción NO se puede deshacer</small>
                </button>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={handleCloseDeleteModal}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;