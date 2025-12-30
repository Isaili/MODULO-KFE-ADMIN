import React from 'react';
import { FaTrophy, FaChartLine, FaMoneyBillWave, FaStar } from 'react-icons/fa';

const TopProducts = ({ products }) => {
  // Asignar posiciones (1°, 2°, 3°)
  const rankedProducts = products.map((product, index) => ({
    ...product,
    position: index + 1,
    positionIcon: index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'
  }));

  // Calcular métricas globales
  const totalQuantity = products.reduce((sum, p) => sum + p.totalQuantity, 0);
  const totalRevenue = products.reduce((sum, p) => sum + p.totalRevenue, 0);
  const averageRevenuePerProduct = totalRevenue / products.length;

  const getPositionClass = (position) => {
    switch(position) {
      case 1: return 'first-place';
      case 2: return 'second-place';
      case 3: return 'third-place';
      default: return '';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Bebida Caliente': '#8B4513',
      'Bebida Fría': '#1E90FF',
      'Comida': '#32CD32',
      'Postre': '#FF69B4',
      'Otros': '#808080'
    };
    return colors[category] || '#808080';
  };

  return (
    <div className="top-products-container">
      <div className="section-header">
        <h3><FaTrophy /> Productos Más Vendidos</h3>
        <p className="section-subtitle">
          Análisis de los productos con mayor desempeño
        </p>
      </div>

      {/* Métricas principales */}
      <div className="top-metrics">
        <div className="metric-card">
          <div className="metric-icon">
            <FaChartLine />
          </div>
          <div className="metric-content">
            <div className="metric-value">{totalQuantity}</div>
            <div className="metric-label">Unidades Totales Vendidas</div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-icon">
            <FaMoneyBillWave />
          </div>
          <div className="metric-content">
            <div className="metric-value">${totalRevenue.toFixed(2)}</div>
            <div className="metric-label">Ingresos Generados</div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-icon">
            <FaStar />
          </div>
          <div className="metric-content">
            <div className="metric-value">${averageRevenuePerProduct.toFixed(2)}</div>
            <div className="metric-label">Promedio por Producto</div>
          </div>
        </div>
      </div>

      {/* Lista de productos top */}
      <div className="top-products-list">
        {rankedProducts.map((product) => (
          <div 
            key={product.product._id} 
            className={`top-product-card ${getPositionClass(product.position)}`}
          >
            <div className="product-position">
              <span className="position-icon">{product.positionIcon}</span>
              <span className="position-number">{product.position}°</span>
            </div>
            
            <div className="product-info">
              <div className="product-header">
                <h4 className="product-name">{product.product.name}</h4>
                <span 
                  className="product-category"
                  style={{ 
                    backgroundColor: getCategoryColor(product.product.category),
                    color: 'white'
                  }}
                >
                  {product.product.category}
                </span>
              </div>
              
              <div className="product-details">
                <div className="product-metric">
                  <span className="metric-label">Precio Unitario:</span>
                  <span className="metric-value">${product.product.price.toFixed(2)}</span>
                </div>
                
                <div className="product-metric">
                  <span className="metric-label">Unidades Vendidas:</span>
                  <span className="metric-value highlight">{product.totalQuantity}</span>
                </div>
                
                <div className="product-metric">
                  <span className="metric-label">Ingresos Totales:</span>
                  <span className="metric-value revenue">${product.totalRevenue.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="product-performance">
                <div className="performance-bar">
                  <div 
                    className="performance-fill"
                    style={{ 
                      width: `${(product.totalQuantity / totalQuantity) * 100}%`,
                      backgroundColor: getCategoryColor(product.product.category)
                    }}
                  ></div>
                </div>
                <div className="performance-text">
                  Representa el {((product.totalQuantity / totalQuantity) * 100).toFixed(1)}% de las ventas totales
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Análisis adicional */}
      <div className="product-analysis">
        <h4>Análisis del Desempeño</h4>
        <div className="analysis-grid">
          <div className="analysis-card">
            <h5>Producto Líder</h5>
            <p className="analysis-value">{rankedProducts[0]?.product.name}</p>
            <p className="analysis-detail">
              Genera ${rankedProducts[0]?.totalRevenue.toFixed(2)} en ingresos
            </p>
          </div>
          
          <div className="analysis-card">
            <h5>Margen de Contribución</h5>
            <p className="analysis-value">
              ${((rankedProducts[0]?.totalRevenue - rankedProducts[rankedProducts.length - 1]?.totalRevenue) || 0).toFixed(2)}
            </p>
            <p className="analysis-detail">
              Diferencia entre el 1° y 3° lugar
            </p>
          </div>
          
          <div className="analysis-card">
            <h5>Concentración de Ventas</h5>
            <p className="analysis-value">
              {((rankedProducts.slice(0, 3).reduce((sum, p) => sum + p.totalRevenue, 0) / totalRevenue) * 100).toFixed(1)}%
            </p>
            <p className="analysis-detail">
              Los 3 principales productos
            </p>
          </div>
        </div>
      </div>

      {/* Recomendaciones */}
      <div className="recommendations">
        <h4><FaStar /> Recomendaciones</h4>
        <ul className="recommendation-list">
          <li>
            <strong>Incrementar stock</strong> del producto líder ({rankedProducts[0]?.product.name})
            para satisfacer la alta demanda
          </li>
          <li>
            <strong>Promocionar</strong> productos de menor desempeño en combos con los productos top
          </li>
          <li>
            <strong>Analizar</strong> posibilidad de ajustar precios basado en la popularidad
          </li>
          <li>
            <strong>Reabastecer</strong> categorías con mayor representación en los productos top
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TopProducts;