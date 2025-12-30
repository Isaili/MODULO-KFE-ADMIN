import React from 'react';

const ProductCard = ({ product, onEdit, onDelete, onView }) => {
  const getStockClass = (stock) => {
    if (stock > 50) return 'stock-high';
    if (stock > 10) return 'stock-medium';
    return 'stock-low';
  };

  const profit = product.price - product.cost;
  const profitMargin = product.price > 0 ? ((profit / product.price) * 100).toFixed(1) : 0;

  return (
    <div className="product-card">
      <div className="product-card-header">
        <h3>{product.name}</h3>
        <span className="category">{product.category}</span>
      </div>
      
      <div className="product-card-body">
        <p className="description">{product.description}</p>
        
        <div className="product-info">
          <div className="price-section">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <span className="cost">Costo: ${product.cost.toFixed(2)}</span>
          </div>
          
          <div className="profit-info">
            <span>Ganancia: ${profit.toFixed(2)}</span>
            <span>({profitMargin}%)</span>
          </div>
          
          <div className="stock-info">
            <span className={`product-stock ${getStockClass(product.stock)}`}>
              Stock: {product.stock}
            </span>
            <span className={`status ${product.isActive ? 'active' : 'inactive'}`}>
              {product.isActive ? 'Activo' : 'Inactivo'}
            </span>
          </div>
        </div>
        
        <div className="product-actions">
          <button className="btn btn-primary btn-sm" onClick={() => onView(product._id)}>
            Ver
          </button>
          <button className="btn btn-warning btn-sm" onClick={() => onEdit(product)}>
            Editar
          </button>
          <button 
            className="btn btn-danger btn-sm" 
            
            onClick={() => onDelete()}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;