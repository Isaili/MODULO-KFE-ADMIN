import React from 'react';
import { FaEdit, FaTrash, FaCalendar, FaMoneyBillWave, FaBoxOpen, FaTag } from 'react-icons/fa';

const ProductDetail = ({ product, onClose, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateProfit = () => {
    const profit = product.price - product.cost;
    const margin = (profit / product.price) * 100;
    return { profit: profit.toFixed(2), margin: margin.toFixed(1) };
  };

  const { profit, margin } = calculateProfit();

  return (
    <div className="product-detail card">
      <div className="card-header">
        <h2>Detalles del Producto</h2>
        <button className="btn btn-secondary" onClick={onClose}>
          Cerrar
        </button>
      </div>

      <div className="detail-content">
        <div className="detail-section">
          <h3 className="section-title">
            <FaTag /> Información General
          </h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Nombre:</span>
              <span className="detail-value">{product.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Categoría:</span>
              <span className="detail-value category-badge">{product.category}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Descripción:</span>
              <p className="detail-value description">{product.description}</p>
            </div>
            <div className="detail-item">
              <span className="detail-label">Estado:</span>
              <span className={`status-badge ${product.isActive ? 'active' : 'inactive'}`}>
                {product.isActive ? 'Activo' : 'Inactivo'}
              </span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">
            <FaMoneyBillWave /> Información Financiera
          </h3>
          <div className="detail-grid financial-grid">
            <div className="financial-card">
              <div className="financial-label">Precio de Venta</div>
              <div className="financial-value price">${product.price.toFixed(2)}</div>
            </div>
            <div className="financial-card">
              <div className="financial-label">Costo</div>
              <div className="financial-value cost">${product.cost.toFixed(2)}</div>
            </div>
            <div className="financial-card">
              <div className="financial-label">Ganancia</div>
              <div className="financial-value profit">${profit}</div>
            </div>
            <div className="financial-card">
              <div className="financial-label">Margen</div>
              <div className="financial-value margin">{margin}%</div>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">
            <FaBoxOpen /> Inventario
          </h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Stock Disponible:</span>
              <span className={`stock-value ${product.stock > 20 ? 'high' : product.stock > 5 ? 'medium' : 'low'}`}>
                {product.stock} unidades
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Valor en Inventario:</span>
              <span className="detail-value">
                ${(product.cost * product.stock).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="section-title">
            <FaCalendar /> Información del Sistema
          </h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Creado:</span>
              <span className="detail-value">{formatDate(product.createdAt)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Actualizado:</span>
              <span className="detail-value">{formatDate(product.updatedAt)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">ID del Producto:</span>
              <span className="detail-value id">{product._id}</span>
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <button 
            className="btn btn-warning"
            onClick={() => {
              onEdit(product);
              onClose();
            }}
          >
            <FaEdit /> Editar Producto
          </button>
          <button 
            className="btn btn-danger"
            onClick={() => {
              if (window.confirm(`¿Estás seguro de eliminar "${product.name}"?`)) {
                onDelete(product._id);
              }
            }}
          >
            <FaTrash /> Eliminar Producto
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;