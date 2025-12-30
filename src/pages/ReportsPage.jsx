import React, { useState, useEffect } from 'react';
import SalesChart from '../components/Reports/SalesChart';
import TopProducts from '../components/Reports/TopProducts';
import SalesTable from '../components/Reports/SalesTable';
import DateRangePicker from '../components/Reports/DateRangePicker';
import { reportsService } from '../services/reportsService';
import { salesService } from '../services/salesService';

const ReportsPage = () => {
  const [salesData, setSalesData] = useState([]); // Todas las ventas detalladas
  const [topProducts, setTopProducts] = useState([]); // Top 3 productos
  const [salesByDay, setSalesByDay] = useState([]); // Ventas agrupadas por día
  const [filteredProducts, setFilteredProducts] = useState([]); // Productos filtrados por fecha
  const [filteredSummary, setFilteredSummary] = useState(null); // Resumen filtrado
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);
  const [summary, setSummary] = useState({
    totalSales: 0,
    totalRevenue: 0,
    averageTicket: 0
  });
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      
      const [salesResponse, topProductsResponse, salesChartResponse] = await Promise.all([
        salesService.getAllSales(),
        reportsService.getTopProducts(),
        reportsService.getSalesChart()
      ]);

      console.log('Sales detalladas:', salesResponse);
      console.log('Top productos:', topProductsResponse);
      console.log('Ventas por día:', salesChartResponse);

      // Procesar respuesta de ventas detalladas
      const detailedSales = salesResponse.data || salesResponse;
      setSalesData(detailedSales);

      // Procesar respuesta de productos top
      const topProductsData = topProductsResponse.data || [];
      setTopProducts(topProductsData);

      // Procesar respuesta de ventas por día
      const salesChartData = salesChartResponse.data || [];
      setSalesByDay(salesChartData);

      // Extraer el resumen del endpoint sales-chart
      if (salesChartResponse.summary) {
        setSummary({
          totalSales: salesChartResponse.summary.totalSales || 0,
          totalRevenue: salesChartResponse.summary.totalRevenue || 0,
          averageTicket: salesChartResponse.summary.totalSales > 0 
            ? salesChartResponse.summary.totalRevenue / salesChartResponse.summary.totalSales 
            : 0
        });
      }

    } catch (error) {
      console.error('Error fetching reports:', error);
      alert('Error al cargar reportes');
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeChange = async (startDate, endDate) => {
    if (!startDate || !endDate) {
      // Si no hay fechas, limpiar filtro
      clearFilter();
      return;
    }

    try {
      setFilterLoading(true);
      const response = await reportsService.getProductsSold(startDate, endDate);
      console.log('Datos filtrados por fecha:', response);
      
      // Guardar datos filtrados
      const filteredData = response.data || [];
      const filteredSummaryData = response.summary || null;
      const period = response.period || {};
      
      setFilteredProducts(filteredData);
      setFilteredSummary(filteredSummaryData);
      setDateRange({ startDate, endDate });
      setIsFiltered(true);
      
    } catch (error) {
      console.error('Error fetching filtered data:', error);
      alert('Error al cargar datos filtrados');
    } finally {
      setFilterLoading(false);
    }
  };

  const clearFilter = () => {
    setFilteredProducts([]);
    setFilteredSummary(null);
    setDateRange({ startDate: '', endDate: '' });
    setIsFiltered(false);
  };

  // Calcular métricas adicionales
  const calculateAdditionalMetrics = () => {
    const totalSalesCount = salesData.length;
    const totalRevenueAll = salesData.reduce((sum, sale) => sum + (sale.total || 0), 0);
    const averageTicketAll = totalSalesCount > 0 ? totalRevenueAll / totalSalesCount : 0;

    const uniqueProducts = new Set();
    salesData.forEach(sale => {
      sale.items?.forEach(item => {
        if (item.product?._id) {
          uniqueProducts.add(item.product._id);
        }
      });
    });

    const today = new Date().toISOString().split('T')[0];
    const todaySales = salesData.filter(sale => sale.fechaLocal === today).length;
    const todayRevenue = salesData
      .filter(sale => sale.fechaLocal === today)
      .reduce((sum, sale) => sum + (sale.total || 0), 0);

    return {
      totalSalesCount,
      totalRevenueAll,
      averageTicketAll,
      uniqueProductsCount: uniqueProducts.size,
      todaySales,
      todayRevenue
    };
  };

  const additionalMetrics = calculateAdditionalMetrics();

  // Datos para mostrar (filtrados o normales)
  const displayProducts = isFiltered ? filteredProducts : topProducts;
  const displaySummary = isFiltered ? filteredSummary : summary;

  if (loading) {
    return <div className="loading">Cargando reportes...</div>;
  }

  return (
    <div className="reports-page">
      <div className="page-header">
        <h1>Reportes y Estadísticas</h1>
        <DateRangePicker onChange={handleDateRangeChange} />
      </div>

      {/* Indicador de filtro */}
      {isFiltered && (
        <div className="filter-indicator">
          <div className="filter-info">
            <span className="filter-label">
              📅 Filtrado: <strong>{dateRange.startDate}</strong> al <strong>{dateRange.endDate}</strong>
            </span>
            <button className="btn btn-sm btn-secondary" onClick={clearFilter}>
              Limpiar filtro
            </button>
          </div>
        </div>
      )}

      {filterLoading ? (
        <div className="loading">Aplicando filtro...</div>
      ) : (
        <>
          {/* Resumen principal */}
          <div className="stats-summary">
            <div className="stat-card">
              <h3>Total Ventas</h3>
              <p className="stat-value">
                {isFiltered 
                  ? (filteredSummary?.totalSales || 0) 
                  : summary.totalSales}
              </p>
              <small className="stat-note">
                {isFiltered 
                  ? `Filtrado: ${dateRange.startDate} - ${dateRange.endDate}`
                  : salesByDay.length > 0 
                    ? `${salesByDay[0].date} - ${salesByDay[salesByDay.length - 1].date}`
                    : 'Sin datos'}
              </small>
            </div>
            <div className="stat-card">
              <h3>Ingresos Totales</h3>
              <p className="stat-value">
                ${isFiltered 
                  ? (filteredSummary?.totalRevenue || 0).toFixed(2) 
                  : summary.totalRevenue.toFixed(2)}
              </p>
              <small className="stat-note">
                {isFiltered 
                  ? `${filteredProducts.length} productos vendidos`
                  : `${salesByDay.length} días analizados`}
              </small>
            </div>
            <div className="stat-card">
              <h3>Productos Vendidos</h3>
              <p className="stat-value">
                {isFiltered 
                  ? filteredProducts.length 
                  : topProducts.length}
              </p>
              <small className="stat-note">
                {isFiltered 
                  ? `Items: ${filteredSummary?.totalItemsSold || 0}`
                  : `De ${topProducts[0]?.totalProductsAnalyzed || 0} totales`}
              </small>
            </div>
            <div className="stat-card">
              <h3>Ticket Promedio</h3>
              <p className="stat-value">
                ${isFiltered 
                  ? (filteredSummary?.totalSales > 0 
                    ? (filteredSummary.totalRevenue / filteredSummary.totalSales).toFixed(2) 
                    : '0.00')
                  : summary.averageTicket.toFixed(2)}
              </p>
              <small className="stat-note">
                Por transacción
              </small>
            </div>
          </div>

          {/* Tabla de productos filtrados o top productos */}
          <div className="products-section">
            <div className="section-header">
              <h3>
                {isFiltered ? '📊 Productos Vendidos por Período' : '🏆 Productos Más Vendidos'}
              </h3>
              {isFiltered && (
                <span className="period-info">
                  Período: {dateRange.startDate} - {dateRange.endDate}
                </span>
              )}
            </div>
            
            {isFiltered ? (
              <div className="filtered-products-table">
                {filteredProducts.length > 0 ? (
                  <table className="products-table">
                    <thead>
                      <tr>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Cantidad Vendida</th>
                        <th>Ingresos Totales</th>
                        <th>Ventas</th>
                        <th>Precio Unitario</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((item, index) => (
                        <tr key={item.product?._id || index}>
                          <td>
                            <div className="product-info">
                              <span className="product-name">
                                {item.product?.name || 'Producto eliminado'}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="category-badge">
                              {item.product?.category || 'N/A'}
                            </span>
                          </td>
                          <td>
                            <span className="quantity">{item.totalQuantity}</span>
                          </td>
                          <td>
                            <span className="revenue">${item.totalRevenue.toFixed(2)}</span>
                          </td>
                          <td>
                            <span className="sales-count">{item.salesCount}</span>
                          </td>
                          <td>
                            <span className="unit-price">${item.product?.price?.toFixed(2) || '0.00'}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="no-data">
                    <p>No hay productos vendidos en este período</p>
                  </div>
                )}
              </div>
            ) : (
              <TopProducts products={topProducts} />
            )}
          </div>

          {/* Métricas adicionales */}
          <div className="additional-metrics">
            <h3>Métricas {isFiltered ? 'del Período' : 'Generales'}</h3>
            <div className="metrics-grid">
              <div className="metric-item">
                <span className="metric-label">
                  {isFiltered ? 'Productos Vendidos:' : 'Productos Totales:'}
                </span>
                <span className="metric-value">
                  {isFiltered 
                    ? (filteredSummary?.totalProducts || 0)
                    : additionalMetrics.uniqueProductsCount}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">
                  {isFiltered ? 'Items Vendidos:' : 'Items Totales Vendidos:'}
                </span>
                <span className="metric-value">
                  {isFiltered 
                    ? (filteredSummary?.totalItemsSold || 0)
                    : 'N/A'}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">
                  {isFiltered ? 'Ingresos Período:' : 'Ingresos Totales:'}
                </span>
                <span className="metric-value">
                  ${isFiltered 
                    ? (filteredSummary?.totalRevenue || 0).toFixed(2)
                    : additionalMetrics.totalRevenueAll.toFixed(2)}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Transacciones:</span>
                <span className="metric-value">
                  {isFiltered 
                    ? (filteredSummary?.totalSales || 0)
                    : additionalMetrics.totalSalesCount}
                </span>
              </div>
              {!isFiltered && (
                <>
                  <div className="metric-item">
                    <span className="metric-label">Ventas Hoy:</span>
                    <span className="metric-value">{additionalMetrics.todaySales}</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">Ingresos Hoy:</span>
                    <span className="metric-value">${additionalMetrics.todayRevenue.toFixed(2)}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Gráficas (solo cuando no hay filtro) */}
          {!isFiltered && salesByDay.length > 0 && topProducts.length > 0 ? (
            <SalesChart 
              salesData={salesByDay} 
              topProductsData={topProducts} 
            />
          ) : !isFiltered ? (
            <div className="no-data">
              <p>No hay datos suficientes para mostrar gráficas</p>
            </div>
          ) : null}

          {/* Últimas ventas (solo cuando no hay filtro) */}
          {!isFiltered && salesData.length > 0 && (
            <div className="recent-sales-section">
              <div className="section-header">
                <h3>Últimas 10 Ventas</h3>
              </div>
              <SalesTable sales={salesData.slice(0, 10)} />
              <div className="table-footer">
                <small>Mostrando 10 de {salesData.length} ventas totales</small>
              </div>
            </div>
          )}

          {/* Desglose por día (solo cuando no hay filtro) */}
          {!isFiltered && salesByDay.length > 0 && (
            <div className="daily-breakdown">
              <h3>Desglose por Día</h3>
              <div className="days-grid">
                {salesByDay.map((day, index) => (
                  <div key={index} className="day-card">
                    <div className="day-header">
                      <h4>{day.date}</h4>
                      <span className={`day-trend ${index > 0 && day.totalRevenue > salesByDay[index-1].totalRevenue ? 'up' : 'down'}`}>
                        {index > 0 ? 
                          `${((day.totalRevenue - salesByDay[index-1].totalRevenue) / salesByDay[index-1].totalRevenue * 100).toFixed(1)}%` 
                          : '-'
                        }
                      </span>
                    </div>
                    <div className="day-stats">
                      <div className="day-stat">
                        <span className="stat-label">Ventas:</span>
                        <span className="stat-value">{day.totalSales}</span>
                      </div>
                      <div className="day-stat">
                        <span className="stat-label">Ingresos:</span>
                        <span className="stat-value">${day.totalRevenue.toFixed(2)}</span>
                      </div>
                      <div className="day-stat">
                        <span className="stat-label">Ticket Prom:</span>
                        <span className="stat-value">${day.averageTicket.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ReportsPage;