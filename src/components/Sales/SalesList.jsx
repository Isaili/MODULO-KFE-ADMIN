import React, { useState } from 'react';
import { FaSearch, FaFilter, FaCalendar, FaEye, FaReceipt } from 'react-icons/fa';

const SalesList = ({ sales, onViewSale, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPayment, setFilterPayment] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [dateFilter, setDateFilter] = useState('all');

  // Filtrar ventas
  const filteredSales = sales.filter(sale => {
    const matchesSearch = 
      sale.saleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.seller.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || sale.status === filterStatus;
    const matchesPayment = filterPayment === 'all' || sale.paymentMethod === filterPayment;
    
    // Filtro por fecha
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const saleDate = new Date(sale.createdAt);
      const today = new Date();
      
      switch(dateFilter) {
        case 'today':
          matchesDate = sale.fechaLocal === today.toISOString().split('T')[0];
          break;
        case 'week':
          const weekAgo = new Date();
          weekAgo.setDate(today.getDate() - 7);
          matchesDate = saleDate >= weekAgo;
          break;
        case 'month':
          const monthAgo = new Date();
          monthAgo.setMonth(today.getMonth() - 1);
          matchesDate = saleDate >= monthAgo;
          break;
        default:
          matchesDate = true;
      }
    }
    
    return matchesSearch && matchesStatus && matchesPayment && matchesDate;
  });

  // Ordenar ventas
  const sortedSales = [...filteredSales].sort((a, b) => {
    let valueA, valueB;
    
    switch(sortBy) {
      case 'total':
        valueA = a.total;
        valueB = b.total;
        break;
      case 'saleNumber':
        valueA = a.saleNumber;
        valueB = b.saleNumber;
        break;
      default:
        valueA = new Date(a.createdAt);
        valueB = new Date(b.createdAt);
    }
    
    return sortOrder === 'asc' ? valueA - valueB : valueB - valueA;
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completada':
        return 'success';
      case 'Pendiente':
        return 'warning';
      case 'Cancelada':
        return 'danger';
      default:
        return 'info';
    }
  };

  const getPaymentIcon = (method) => {
    switch(method) {
      case 'Efectivo':
        return '💵';
      case 'Tarjeta':
        return '💳';
      case 'Transferencia':
        return '🏦';
      default:
        return '💰';
    }
  };

  return (
    <div className="sales-list-container">
      {/* Filtros */}
      <div className="filters-section card">
        <div className="filter-row">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Buscar por número o vendedor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-controls">
            <div className="filter-group">
              <label>Estado:</label>
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                <option value="all">Todos</option>
                <option value="Completada">Completadas</option>
                <option value="Pendiente">Pendientes</option>
                <option value="Cancelada">Canceladas</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Método de pago:</label>
              <select 
                value={filterPayment} 
                onChange={(e) => setFilterPayment(e.target.value)}
                className="filter-select"
              >
                <option value="all">Todos</option>
                <option value="Efectivo">Efectivo</option>
                <option value="Tarjeta">Tarjeta</option>
                <option value="Transferencia">Transferencia</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Fecha:</label>
              <select 
                value={dateFilter} 
                onChange={(e) => setDateFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">Todo el tiempo</option>
                <option value="today">Hoy</option>
                <option value="week">Última semana</option>
                <option value="month">Último mes</option>
              </select>
            </div>

            <div className="sort-options">
              <button 
                className={`sort-btn ${sortBy === 'createdAt' ? 'active' : ''}`}
                onClick={() => handleSort('createdAt')}
              >
                <FaCalendar /> Fecha
              </button>
              <button 
                className={`sort-btn ${sortBy === 'total' ? 'active' : ''}`}
                onClick={() => handleSort('total')}
              >
                <FaReceipt /> Total
              </button>
            </div>
          </div>
        </div>

        <div className="filter-info">
          <span className="results-count">
            Mostrando {sortedSales.length} de {sales.length} ventas
          </span>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={onRefresh}
          >
            Actualizar
          </button>
        </div>
      </div>

      {/* Tabla de ventas */}
      {sortedSales.length === 0 ? (
        <div className="no-results">
          <p>No se encontraron ventas con los filtros aplicados.</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              setSearchTerm('');
              setFilterStatus('all');
              setFilterPayment('all');
              setDateFilter('all');
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="sales-table-container">
          <table className="sales-table">
            <thead>
              <tr>
                <th>N° Venta</th>
                <th>Productos</th>
                <th>Total</th>
                <th>Método Pago</th>
                <th>Vendedor</th>
                <th>Fecha y Hora</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {sortedSales.map((sale) => (
                <tr key={sale._id} className="sale-row">
                  <td>
                    <div className="sale-number">
                      <FaReceipt />
                      {sale.saleNumber}
                    </div>
                  </td>
                  <td>
                    <div className="sale-items">
                      {sale.items.slice(0, 2).map((item, index) => (
                        <div key={index} className="sale-item">
                          <span className="item-name">
                            {item.product?.name || 'Producto eliminado'}
                          </span>
                          <span className="item-quantity">x{item.quantity}</span>
                        </div>
                      ))}
                      {sale.items.length > 2 && (
                        <div className="more-items">
                          +{sale.items.length - 2} más
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="sale-total">
                      ${sale.total.toFixed(2)}
                    </div>
                  </td>
                  <td>
                    <div className="payment-method">
                      <span className="payment-icon">
                        {getPaymentIcon(sale.paymentMethod)}
                      </span>
                      {sale.paymentMethod}
                    </div>
                  </td>
                  <td>
                    <div className="seller-info">
                      {sale.seller}
                    </div>
                  </td>
                  <td>
                    <div className="sale-date">
                      <div>{sale.fechaLocal}</div>
                      <small>{sale.horaLocal}</small>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusColor(sale.status)}`}>
                      {sale.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => onViewSale(sale)}
                      title="Ver detalles"
                    >
                      <FaEye /> Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SalesList;