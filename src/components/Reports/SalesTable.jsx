import React, { useState } from 'react';
import { FaReceipt, FaMoneyBillWave, FaUser, FaCalendar } from 'react-icons/fa';

const SalesTable = ({ sales }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');

  // Ordenar ventas
  const sortedSales = [...sales].sort((a, b) => {
    let aValue, bValue;
    
    switch(sortField) {
      case 'total':
        aValue = a.total;
        bValue = b.total;
        break;
      case 'createdAt':
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
      case 'saleNumber':
        aValue = a.saleNumber;
        bValue = b.saleNumber;
        break;
      default:
        aValue = a[sortField];
        bValue = b[sortField];
    }
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Calcular paginación
  const totalPages = Math.ceil(sortedSales.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSales = sortedSales.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'completada':
        return 'success';
      case 'pendiente':
        return 'warning';
      case 'cancelada':
        return 'danger';
      default:
        return 'info';
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch(method.toLowerCase()) {
      case 'efectivo':
        return '💵';
      case 'tarjeta':
        return '💳';
      case 'transferencia':
        return '🏦';
      default:
        return '💰';
    }
  };

  // Estadísticas
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalItems = sales.reduce((sum, sale) => 
    sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
  const averageTicket = sales.length > 0 ? totalRevenue / sales.length : 0;

  return (
    <div className="sales-table-container">
      <div className="sales-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <FaReceipt />
          </div>
          <div className="stat-content">
            <div className="stat-value">{sales.length}</div>
            <div className="stat-label">Ventas Totales</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <FaMoneyBillWave />
          </div>
          <div className="stat-content">
            <div className="stat-value">${totalRevenue.toFixed(2)}</div>
            <div className="stat-label">Ingresos Totales</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-content">
            <div className="stat-value">{totalItems}</div>
            <div className="stat-label">Artículos Vendidos</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-content">
            <div className="stat-value">${averageTicket.toFixed(2)}</div>
            <div className="stat-label">Ticket Promedio</div>
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="sales-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('saleNumber')}>
                <div className="table-header">
                  N° Venta
                  {sortField === 'saleNumber' && (
                    <span className="sort-indicator">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th>Productos</th>
              <th onClick={() => handleSort('total')}>
                <div className="table-header">
                  Total
                  {sortField === 'total' && (
                    <span className="sort-indicator">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th>Método Pago</th>
              <th>Vendedor</th>
              <th onClick={() => handleSort('createdAt')}>
                <div className="table-header">
                  Fecha
                  {sortField === 'createdAt' && (
                    <span className="sort-indicator">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {paginatedSales.map((sale) => (
              <tr key={sale._id} className="sale-row">
                <td>
                  <div className="sale-number">
                    <FaReceipt />
                    {sale.saleNumber}
                  </div>
                </td>
                <td>
                  <div className="products-list">
                    {sale.items.slice(0, 2).map((item, index) => (
                      <div key={index} className="product-item">
                        <span className="product-name">
                          {item.product?.name || 'Producto eliminado'}
                        </span>
                        <span className="product-quantity">x{item.quantity}</span>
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
                      {getPaymentMethodIcon(sale.paymentMethod)}
                    </span>
                    {sale.paymentMethod}
                  </div>
                </td>
                <td>
                  <div className="seller-info">
                    <FaUser />
                    {sale.seller}
                  </div>
                </td>
                <td>
                  <div className="sale-date">
                    <FaCalendar />
                    {sale.fechaLocal}
                    <small>{sale.horaLocal}</small>
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${getStatusColor(sale.status)}`}>
                    {sale.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  className={`page-btn ${currentPage === pageNum ? 'active' : ''}`}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Siguiente
          </button>
        </div>
      )}

      <div className="table-footer">
        <div className="results-info">
          Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPage, sortedSales.length)} de {sortedSales.length} ventas
        </div>
        <div className="items-per-page">
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setCurrentPage(1);
              
            }}
            className="page-select"
          >
            <option value="10">10 por página</option>
            <option value="25">25 por página</option>
            <option value="50">50 por página</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SalesTable;