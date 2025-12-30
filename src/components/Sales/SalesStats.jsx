import React from 'react';
import { FaChartLine, FaMoneyBillWave, FaReceipt, FaCalendarDay, FaTicketAlt } from 'react-icons/fa';

const SalesStats = ({ stats }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="sales-stats-section">
      <h3>Resumen de Ventas</h3>
      <div className="stats-grid">
        <div className="stat-card sales">
          <div className="stat-icon">
            <FaReceipt />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalSales}</div>
            <div className="stat-label">Total Ventas</div>
          </div>
        </div>

        <div className="stat-card revenue">
          <div className="stat-icon">
            <FaMoneyBillWave />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(stats.totalRevenue)}</div>
            <div className="stat-label">Ingresos Totales</div>
          </div>
        </div>

        <div className="stat-card average">
          <div className="stat-icon">
            <FaTicketAlt />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(stats.averageTicket)}</div>
            <div className="stat-label">Ticket Promedio</div>
          </div>
        </div>

        <div className="stat-card today">
          <div className="stat-icon">
            <FaCalendarDay />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.todaySales}</div>
            <div className="stat-label">Ventas Hoy</div>
            <div className="stat-sub">{formatCurrency(stats.todayRevenue)}</div>
          </div>
        </div>

        <div className="stat-card growth">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalSales > 0 ? '100%' : '0%'}</div>
            <div className="stat-label">Tasa de Conversión</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesStats;