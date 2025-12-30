import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { FaSearch, FaFilter, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';

const ProductList = ({ products, onEdit, onDelete, onView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [activeFilter, setActiveFilter] = useState('all');

  // Extraer categorías únicas
  const categories = ['all', ...new Set(products.map(p => p.category))];

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesActive = activeFilter === 'all' || 
                         (activeFilter === 'active' && product.isActive) ||
                         (activeFilter === 'inactive' && !product.isActive);
    
    return matchesSearch && matchesCategory && matchesActive;
  });

  // Ordenar productos
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    let valueA, valueB;
    
    switch(sortBy) {
      case 'price':
        valueA = a.price;
        valueB = b.price;
        break;
      case 'stock':
        valueA = a.stock;
        valueB = b.stock;
        break;
      case 'profit':
        valueA = a.price - a.cost;
        valueB = b.price - b.cost;
        break;
      default:
        valueA = a.name.toLowerCase();
        valueB = b.name.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return valueA > valueB ? 1 : -1;
    } else {
      return valueA < valueB ? 1 : -1;
    }
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Estadísticas
  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.isActive).length;
  const lowStockProducts = products.filter(p => p.stock <= 10).length;
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.cost * p.stock), 0);

  return (
    <div className="product-list-container">
      {/* Estadísticas */}
      <div className="stats-overview">
        <div className="stat-item">
          <div className="stat-number">{totalProducts}</div>
          <div className="stat-label">Total Productos</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{activeProducts}</div>
          <div className="stat-label">Productos Activos</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{lowStockProducts}</div>
          <div className="stat-label">Stock Bajo</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">${totalInventoryValue.toFixed(2)}</div>
          <div className="stat-label">Valor Inventario</div>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="filters-section card">
        <div className="filter-group">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-row">
            <div className="filter-item">
              <FaFilter />
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'Todas las categorías' : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-item">
              <select 
                value={activeFilter} 
                onChange={(e) => setActiveFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">Todos los estados</option>
                <option value="active">Solo activos</option>
                <option value="inactive">Solo inactivos</option>
              </select>
            </div>

            <div className="filter-item sort-options">
              <span>Ordenar por:</span>
              <button 
                className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
                onClick={() => handleSort('name')}
              >
                Nombre {sortBy === 'name' && (sortOrder === 'asc' ? <FaSortAmountDown /> : <FaSortAmountUp />)}
              </button>
              <button 
                className={`sort-btn ${sortBy === 'price' ? 'active' : ''}`}
                onClick={() => handleSort('price')}
              >
                Precio {sortBy === 'price' && (sortOrder === 'asc' ? <FaSortAmountDown /> : <FaSortAmountUp />)}
              </button>
              <button 
                className={`sort-btn ${sortBy === 'stock' ? 'active' : ''}`}
                onClick={() => handleSort('stock')}
              >
                Stock {sortBy === 'stock' && (sortOrder === 'asc' ? <FaSortAmountDown /> : <FaSortAmountUp />)}
              </button>
            </div>
          </div>
        </div>

        <div className="filter-info">
          <span className="results-count">
            Mostrando {sortedProducts.length} de {products.length} productos
          </span>
          {searchTerm && (
            <span className="search-term">
              Buscando: "{searchTerm}"
            </span>
          )}
        </div>
      </div>

      {/* Lista de productos */}
      {sortedProducts.length === 0 ? (
        <div className="no-results">
          <p>No se encontraron productos con los filtros aplicados.</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              setSearchTerm('');
              setFilterCategory('all');
              setActiveFilter('all');
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {sortedProducts.map(product => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={onEdit}
              onDelete={() => onDelete(product._id, product.name)}
              onView={() => onView(product._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;