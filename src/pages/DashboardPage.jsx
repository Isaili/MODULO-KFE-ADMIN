import React, { useState, useEffect } from 'react';
import { 
  FaCoffee, 
  FaChartLine, 
  FaMoneyBillWave, 
  FaUsers, 
  FaShoppingCart,
  FaExclamationTriangle,
  FaArrowUp,
  FaArrowDown,
  FaCalendarAlt
} from 'react-icons/fa';

import { productService } from '../services/productService';
import { reportsService } from '../services/reportsService';
const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState({
    products: [],
    sales: [],
    topProducts: [],
    loading: true
  });

  const [timeRange, setTimeRange] = useState('today');

  useEffect(() => {
    fetchDashboardData();
  }, [timeRange]);

  const fetchDashboardData = async () => {
    try {
      setDashboardData(prev => ({ ...prev, loading: true }));
      
      const [productsRes, salesRes, topProductsRes] = await Promise.all([
      productService.getAllProducts(),
      reportsService.getAllSales(),
      reportsService.getTopProducts()
    ]);


       setDashboardData({
      products: productsRes.data || productsRes, // Dependiendo de cómo venga la respuesta
      sales: salesRes.data || salesRes.data.data || salesRes,
      topProducts: topProductsRes.data || topProductsRes.data.data || topProductsRes,
      loading: false
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    setDashboardData(prev => ({ ...prev, loading: false }));
  }
};;

  // Calcular métricas
  const calculateMetrics = () => {
    const { products, sales } = dashboardData;
    
    const totalProducts = products.length;
    const activeProducts = products.filter(p => p.isActive).length;
    const lowStockProducts = products.filter(p => p.stock <= 10).length;
    
    const totalSales = sales.length;
    const todaySales = sales.filter(s => {
      const saleDate = new Date(s.createdAt).toDateString();
      return saleDate === new Date().toDateString();
    }).length;
    
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const todayRevenue = sales
      .filter(s => new Date(s.createdAt).toDateString() === new Date().toDateString())
      .reduce((sum, sale) => sum + sale.total, 0);
    
    const averageTicket = totalSales > 0 ? totalRevenue / totalSales : 0;
    
    const inventoryValue = products.reduce((sum, p) => sum + (p.cost * p.stock), 0);
    
    return {
      totalProducts,
      activeProducts,
      lowStockProducts,
      totalSales,
      todaySales,
      totalRevenue,
      todayRevenue,
      averageTicket,
      inventoryValue
    };
  };

  const metrics = calculateMetrics();

  const getSalesTrend = () => {
    if (dashboardData.sales.length < 2) return { trend: 'stable', percentage: 0 };
    
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const todaySales = dashboardData.sales.filter(s => 
      new Date(s.createdAt).toDateString() === today.toDateString()
    ).reduce((sum, sale) => sum + sale.total, 0);
    
    const yesterdaySales = dashboardData.sales.filter(s => 
      new Date(s.createdAt).toDateString() === yesterday.toDateString()
    ).reduce((sum, sale) => sum + sale.total, 0);
    
    if (yesterdaySales === 0) return { trend: 'up', percentage: 100 };
    
    const percentage = ((todaySales - yesterdaySales) / yesterdaySales) * 100;
    return {
      trend: todaySales > yesterdaySales ? 'up' : todaySales < yesterdaySales ? 'down' : 'stable',
      percentage: Math.abs(percentage)
    };
  };

  const salesTrend = getSalesTrend();

  const StatCard = ({ title, value, icon, color, trend, subtitle }) => (
    <div className="stat-card dashboard">
      <div className="stat-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-title">{title}</div>
        {trend && (
          <div className={`stat-trend ${trend.trend}`}>
            {trend.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
            {trend.percentage}%
          </div>
        )}
        {subtitle && <div className="stat-subtitle">{subtitle}</div>}
      </div>
    </div>
  );

  const QuickAction = ({ icon, label, action, color }) => (
    <button className="quick-action-btn" onClick={action} style={{ borderColor: color }}>
      <div className="action-icon" style={{ color }}>
        {icon}
      </div>
      <span className="action-label">{label}</span>
    </button>
  );

  if (dashboardData.loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Cargando datos del dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Dashboard de Administración</h1>
        <div className="date-range-selector">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="range-select"
          >
            <option value="today">Hoy</option>
            <option value="week">Esta semana</option>
            <option value="month">Este mes</option>
            <option value="year">Este año</option>
            <option value="all">Todo el tiempo</option>
          </select>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="metrics-grid">
        <StatCard
          title="Productos Activos"
          value={metrics.activeProducts}
          icon={<FaCoffee />}
          color="#8B4513"
          subtitle={`de ${metrics.totalProducts} totales`}
        />
        
        <StatCard
          title="Ventas Hoy"
          value={metrics.todaySales}
          icon={<FaShoppingCart />}
          color="#28a745"
          trend={salesTrend}
          subtitle={`$${metrics.todayRevenue.toFixed(2)} ingresos`}
        />
        
        <StatCard
          title="Ingresos Totales"
          value={`$${metrics.totalRevenue.toFixed(2)}`}
          icon={<FaMoneyBillWave />}
          color="#17a2b8"
          subtitle={`Ticket promedio: $${metrics.averageTicket.toFixed(2)}`}
        />
        
        <StatCard
          title="Stock Bajo"
          value={metrics.lowStockProducts}
          icon={<FaExclamationTriangle />}
          color="#dc3545"
          subtitle="Reabastecimiento necesario"
        />
      </div>

      {/* Acciones rápidas */}
      <div className="quick-actions-section">
        <h3>Acciones Rápidas</h3>
        <div className="quick-actions-grid">
          <QuickAction
            icon={<FaCoffee />}
            label="Agregar Producto"
            action={() => window.location.href = '/products?action=add'}
            color="#8B4513"
          />
          <QuickAction
            icon={<FaShoppingCart />}
            label="Nueva Venta"
            action={() => window.location.href = '/sales?action=new'}
            color="#28a745"
          />
          <QuickAction
            icon={<FaChartLine />}
            label="Ver Reportes"
            action={() => window.location.href = '/reports'}
            color="#17a2b8"
          />
          <QuickAction
            icon={<FaUsers />}
            label="Gestionar Usuarios"
            action={() => window.location.href = '/users'}
            color="#6c757d"
          />
        </div>
      </div>

      {/* Productos top y alertas */}
      <div className="dashboard-content">
        <div className="top-products-section">
          <div className="section-header">
            <h3>Productos Más Vendidos</h3>
            <a href="/reports" className="view-all-link">Ver todos →</a>
          </div>
          <div className="top-products-mini">
            {dashboardData.topProducts.slice(0, 3).map((product, index) => (
              <div key={product.product._id} className="top-product-mini">
                <div className="product-rank">{index + 1}</div>
                <div className="product-info-mini">
                  <div className="product-name-mini">{product.product.name}</div>
                  <div className="product-stats">
                    <span className="quantity">{product.totalQuantity} unidades</span>
                    <span className="revenue">${product.totalRevenue.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="alerts-section">
          <div className="section-header">
            <h3>Alertas y Notificaciones</h3>
            <span className="alert-count">{metrics.lowStockProducts}</span>
          </div>
          <div className="alerts-list">
            {metrics.lowStockProducts > 0 && (
              <div className="alert-item warning">
                <FaExclamationTriangle />
                <div className="alert-content">
                  <div className="alert-title">Productos con stock bajo</div>
                  <div className="alert-desc">
                    {metrics.lowStockProducts} productos necesitan reabastecimiento
                  </div>
                </div>
              </div>
            )}
            
            {dashboardData.products.filter(p => !p.isActive).length > 0 && (
              <div className="alert-item info">
                <FaCoffee />
                <div className="alert-content">
                  <div className="alert-title">Productos inactivos</div>
                  <div className="alert-desc">
                    {dashboardData.products.filter(p => !p.isActive).length} productos están desactivados
                  </div>
                </div>
              </div>
            )}
            
            <div className="alert-item success">
              <FaCalendarAlt />
              <div className="alert-content">
                <div className="alert-title">Resumen del día</div>
                <div className="alert-desc">
                  {metrics.todaySales} ventas hoy por ${metrics.todayRevenue.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resumen financiero */}
      <div className="financial-summary">
        <h3>Resumen Financiero</h3>
        <div className="financial-grid">
          <div className="financial-item">
            <div className="financial-label">Valor del Inventario</div>
            <div className="financial-value">${metrics.inventoryValue.toFixed(2)}</div>
          </div>
          <div className="financial-item">
            <div className="financial-label">Ingresos Mensuales</div>
            <div className="financial-value">${(metrics.totalRevenue / 12).toFixed(2)}</div>
          </div>
          <div className="financial-item">
            <div className="financial-label">Productividad</div>
            <div className="financial-value">
              {metrics.totalSales > 0 ? (metrics.totalRevenue / metrics.totalSales).toFixed(2) : '0.00'}
            </div>
            <div className="financial-sub">Venta promedio</div>
          </div>
        </div>
      </div>

      {/* Últimas ventas */}
      <div className="recent-sales">
        <div className="section-header">
          <h3>Ventas Recientes</h3>
          <a href="/sales" className="view-all-link">Ver todas →</a>
        </div>
        <div className="sales-mini-list">
          {dashboardData.sales.slice(0, 5).map(sale => (
            <div key={sale._id} className="sale-mini-item">
              <div className="sale-number-mini">{sale.saleNumber}</div>
              <div className="sale-details-mini">
                <div className="sale-total-mini">${sale.total.toFixed(2)}</div>
                <div className="sale-time">{sale.horaLocal}</div>
              </div>
              <div className="sale-status-mini">
                <span className={`status-dot ${sale.status === 'Completada' ? 'success' : 'warning'}`}></span>
                {sale.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;