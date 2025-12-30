import React from 'react';
import { FaTimes, FaReceipt, FaUser, FaCalendar, FaMoneyBillWave, FaBox } from 'react-icons/fa';

const SaleDetail = ({ sale, onClose, onRefresh }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completada': return 'success';
      case 'Pendiente': return 'warning';
      case 'Cancelada': return 'danger';
      default: return 'info';
    }
  };

  const getPaymentIcon = (method) => {
    switch(method) {
      case 'Efectivo': return '💵';
      case 'Tarjeta': return '💳';
      case 'Transferencia': return '🏦';
      default: return '💰';
    }
  };

  return (
    <div className="sale-detail-container">
      <div className="sale-detail-header">
        <h2>
          <FaReceipt /> Detalles de Venta
        </h2>
        <button className="btn btn-secondary" onClick={onClose}>
          <FaTimes /> Cerrar
        </button>
      </div>

      <div className="sale-detail-content">
        {/* Información general */}
        <div className="detail-section">
          <h3>Información General</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Número de Venta:</span>
              <span className="detail-value sale-number">{sale.saleNumber}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Fecha y Hora:</span>
              <span className="detail-value">
                <FaCalendar /> {formatDate(sale.createdAt)}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Vendedor:</span>
              <span className="detail-value">
                <FaUser /> {sale.seller}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Estado:</span>
              <span className={`status-badge large ${getStatusColor(sale.status)}`}>
                {sale.status}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Método de Pago:</span>
              <span className="detail-value">
                <span className="payment-icon-large">{getPaymentIcon(sale.paymentMethod)}</span>
                {sale.paymentMethod}
              </span>
            </div>
          </div>
        </div>

        {/* Productos vendidos */}
        <div className="detail-section">
          <h3>
            <FaBox /> Productos Vendidos ({sale.items.length})
          </h3>
          <div className="items-table">
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Cantidad</th>
                  <th>Precio Unitario</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {sale.items.map((item, index) => (
                  <tr key={item._id || index}>
                    <td>
                      <div className="product-info">
                        <span className="product-name">
                          {item.product?.name || 'Producto eliminado'}
                        </span>
                        {!item.product && (
                          <small className="product-deleted">
                            (Producto ya no existe en el catálogo)
                          </small>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="category-badge">
                        {item.product?.category || 'N/A'}
                      </span>
                    </td>
                    <td>
                      <span className="quantity">{item.quantity}</span>
                    </td>
                    <td>
                      <span className="unit-price">${item.unitPrice.toFixed(2)}</span>
                    </td>
                    <td>
                      <span className="subtotal">${item.subtotal.toFixed(2)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resumen financiero */}
        <div className="detail-section">
          <h3>
            <FaMoneyBillWave /> Resumen Financiero
          </h3>
          <div className="financial-summary">
            <div className="financial-item">
              <span className="financial-label">Subtotal Productos:</span>
              <span className="financial-value">
                ${sale.items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)}
              </span>
            </div>
            <div className="financial-item">
              <span className="financial-label">Impuestos:</span>
              <span className="financial-value">$0.00</span>
            </div>
            <div className="financial-item total">
              <span className="financial-label">Total de la Venta:</span>
              <span className="financial-value total-amount">
                ${sale.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="detail-section">
          <h3>Información Adicional</h3>
          <div className="additional-info">
            <div className="info-item">
              <span className="info-label">ID de Transacción:</span>
              <span className="info-value monospace">{sale._id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Fecha Local:</span>
              <span className="info-value">{sale.fechaCompletaLocal}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Total de Artículos:</span>
              <span className="info-value">
                {sale.items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <button className="btn btn-primary" onClick={onRefresh}>
            Actualizar
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Volver a la lista
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaleDetail;