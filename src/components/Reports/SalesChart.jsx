import React from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const SalesChart = ({ salesData, topProductsData }) => {
  // Gráfica de ventas por día
  const salesChartData = {
    labels: salesData.map(item => item.date),
    datasets: [
      {
        label: 'Ventas Totales',
        data: salesData.map(item => item.totalSales),
        borderColor: 'rgb(139, 69, 19)',
        backgroundColor: 'rgba(139, 69, 19, 0.5)',
      },
      {
        label: 'Ingresos ($)',
        data: salesData.map(item => item.totalRevenue),
        borderColor: 'rgb(40, 167, 69)',
        backgroundColor: 'rgba(40, 167, 69, 0.5)',
      }
    ]
  };

  // Gráfica de productos más vendidos
  const topProductsChartData = {
    labels: topProductsData.map(item => item.product.name),
    datasets: [
      {
        label: 'Cantidad Vendida',
        data: topProductsData.map(item => item.totalQuantity),
        backgroundColor: [
          'rgba(139, 69, 19, 0.8)',
          'rgba(210, 105, 30, 0.8)',
          'rgba(245, 222, 179, 0.8)'
        ],
        borderColor: [
          'rgb(139, 69, 19)',
          'rgb(210, 105, 30)',
          'rgb(245, 222, 179)'
        ],
        borderWidth: 1
      }
    ]
  };

  // Gráfica de ingresos por producto
  // Gráfica de ingresos por producto
const revenueChartData = {
  labels: topProductsData.map(item => item.product.name),
  datasets: [
    {
      label: 'Ingresos por Producto ($)',
      data: topProductsData.map(item => item.totalRevenue),
      backgroundColor: [
        'rgba(255, 99, 132, 0.8)',    // Rojo
        'rgba(54, 162, 235, 0.8)',    // Azul
        'rgba(255, 206, 86, 0.8)',    // Amarillo
        'rgba(75, 192, 192, 0.8)',    // Verde azulado
        'rgba(153, 102, 255, 0.8)',   // Púrpura
        'rgba(255, 159, 64, 0.8)',    // Naranja
        'rgba(201, 203, 207, 0.8)',   // Gris
        'rgba(0, 128, 0, 0.8)',       // Verde
        'rgba(128, 0, 128, 0.8)',     // Morado
        'rgba(0, 0, 255, 0.8)'        // Azul oscuro
      ],
      borderColor: [
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 206, 86)',
        'rgb(75, 192, 192)',
        'rgb(153, 102, 255)',
        'rgb(255, 159, 64)',
        'rgb(201, 203, 207)',
        'rgb(0, 128, 0)',
        'rgb(128, 0, 128)',
        'rgb(0, 0, 255)'
      ],
      borderWidth: 2,
      hoverOffset: 15
    }
  ]
};

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Análisis de Ventas'
      }
    }
  };

  // Opciones específicas para la gráfica de pastel más pequeña
  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false, 
    plugins: {
      legend: {
        position: 'right',
        labels: {
          boxWidth: 12, 
          font: {
            size: 10 
          }
        }
      },
      title: {
        display: true,
        text: 'Analisis',
        font: {
          size: 14 
        }
      }
    }
  };

  return (
    <div className="charts-container">
      <div className="chart-row">
        <div className="chart-container">
          <h3 className="chart-title">Ventas por Día</h3>
          <Line data={salesChartData} options={chartOptions} />
        </div>
        
        <div className="chart-container">
          <h3 className="chart-title">Productos Más Vendidos</h3>
          <Bar data={topProductsChartData} options={chartOptions} />
        </div>
      </div>
      
      <div className="chart-row">
        <div className="chart-container">
          <h3 className="chart-title">Ingresos por Producto</h3>
          <div style={{ height: '320px', position: 'relative' }}>
            <Pie data={revenueChartData} options={pieChartOptions} />
          </div>
        </div>
        
        <div className="chart-container">
          <h3 className="chart-title">Ticket Promedio</h3>
          <Line 
            data={{
              labels: salesData.map(item => item.date),
              datasets: [{
                label: 'Ticket Promedio ($)',
                data: salesData.map(item => item.averageTicket),
                borderColor: 'rgb(255, 193, 7)',
                backgroundColor: 'rgba(255, 193, 7, 0.5)',
              }]
            }}
            options={chartOptions}
          />
        </div>
      </div>
    </div>
  );
};

export default SalesChart;