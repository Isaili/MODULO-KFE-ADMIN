import React, { useState, useEffect } from 'react';
import SalesList from '../components/Sales/SalesList';
import SaleDetail from '../components/Sales/SaleDetail';
import SalesStats from '../components/Sales/SalesStats';
// import NewSaleModal from '../components/Sales/NewSaleModal';
import { salesService } from '../services/salesService';

const SalesPage = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSaleDetail, setShowSaleDetail] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalRevenue: 0,
    averageTicket: 0,
    todaySales: 0,
    todayRevenue: 0
  });

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const response = await salesService.getAllSales();
      console.log('Respuesta de ventas:', response);
      const salesData = response.data || response;
      setSales(salesData);
      calculateStats(salesData);
    } catch (error) {
      console.error('Error fetching sales:', error);
      alert('Error al cargar ventas');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (salesData) => {
    const totalSales = salesData.length;
    const totalRevenue = salesData.reduce((sum, sale) => sum + sale.total, 0);
    const averageTicket = totalSales > 0 ? totalRevenue / totalSales : 0;
    
    const today = new Date().toISOString().split('T')[0];
    const todaySalesData = salesData.filter(sale => sale.fechaLocal === today);
    const todaySales = todaySalesData.length;
    const todayRevenue = todaySalesData.reduce((sum, sale) => sum + sale.total, 0);

    setStats({
      totalSales,
      totalRevenue,
      averageTicket,
      todaySales,
      todayRevenue
    });
  };

  const handleViewSale = (sale) => {
    setSelectedSale(sale);
    setShowSaleDetail(true);
  };


  /*
  const handleNewSale = () => {
    setShowNewSaleModal(true);
  };

  const handleCloseNewSaleModal = () => {
    setShowNewSaleModal(false);
  };

  const handleCreateSale = async (saleData) => {
    try {
      await salesService.createSale(saleData);
      alert('Venta registrada exitosamente');
      setShowNewSaleModal(false);
      fetchSales();
    } catch (error) {
      console.error('Error creating sale:', error);
      alert('Error al registrar venta');
    }
  };
  */

  const handleCloseDetail = () => {
    setShowSaleDetail(false);
    setSelectedSale(null);
  };

  if (loading) {
    return (
      <div className="sales-page">
        <div className="page-header">
          <h1>Ventas</h1>
        </div>
        <div className="loading">Cargando ventas...</div>
      </div>
    );
  }

  return (
    <div className="sales-page">
      <div className="page-header">
        <div className="header-left">
          <h1>Ventas</h1>
          <p className="page-subtitle">Historial de todas las ventas registradas</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-success"
            onClick={() => alert('Funcionalidad de nueva venta en desarrollo')}
          >
            + Nueva Venta
          </button>
        </div>
      </div>

      <SalesStats stats={stats} />

      {showSaleDetail ? (
        <SaleDetail
          sale={selectedSale}
          onClose={handleCloseDetail}
          onRefresh={fetchSales}
        />
      ) : (
        <SalesList
          sales={sales}
          onViewSale={handleViewSale}
          onRefresh={fetchSales}
        />
      )}

      
    </div>
  );
};

export default SalesPage;