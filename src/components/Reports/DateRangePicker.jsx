import React, { useState } from 'react';
import { FaCalendarAlt, FaFilter } from 'react-icons/fa';

const DateRangePicker = ({ onChange }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [quickFilter, setQuickFilter] = useState('today');

  const handleQuickFilter = (filter) => {
    setQuickFilter(filter);
    const today = new Date();
    let start = new Date();
    let end = new Date();

    switch(filter) {
      case 'today':
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        break;
      case 'yesterday':
        start.setDate(today.getDate() - 1);
        start.setHours(0, 0, 0, 0);
        end.setDate(today.getDate() - 1);
        end.setHours(23, 59, 59, 999);
        break;
      case 'week':
        start.setDate(today.getDate() - 7);
        break;
      case 'month':
        start.setMonth(today.getMonth() - 1);
        break;
      case 'year':
        start.setFullYear(today.getFullYear() - 1);
        break;
      default:
        break;
    }

    const formatDate = (date) => date.toISOString().split('T')[0];
    
    setStartDate(formatDate(start));
    setEndDate(formatDate(end));
    
    if (onChange) {
      onChange(formatDate(start), formatDate(end));
    }
  };

  const handleApplyFilter = () => {
  if (startDate && endDate) {
    onChange(startDate, endDate); 
  } else {
    alert('Por favor selecciona ambas fechas');
  }
};

  const quickFilters = [
    { id: 'today', label: 'Hoy' },
    { id: 'yesterday', label: 'Ayer' },
    { id: 'week', label: 'Últimos 7 días' },
    { id: 'month', label: 'Últimos 30 días' },
    { id: 'year', label: 'Último año' },
    { id: 'all', label: 'Todo el tiempo' }
  ];

  return (
    <div className="date-range-picker card">
      <div className="picker-header">
        <h3><FaFilter /> Filtro de Fechas</h3>
      </div>
      
      <div className="picker-body">
        <div className="quick-filters">
          <p className="filter-label">Filtros rápidos:</p>
          <div className="filter-buttons">
            {quickFilters.map(filter => (
              <button
                key={filter.id}
                className={`quick-filter-btn ${quickFilter === filter.id ? 'active' : ''}`}
                onClick={() => handleQuickFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="date-inputs">
          <div className="date-input-group">
            <label>
              <FaCalendarAlt /> Fecha Inicio
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="date-input"
              max={endDate || new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="date-input-group">
            <label>
              <FaCalendarAlt /> Fecha Fin
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="date-input"
              min={startDate}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="date-actions">
            <button
              className="btn btn-primary"
              onClick={handleApplyFilter}
              disabled={!startDate || !endDate}
            >
              Aplicar Filtro
            </button>
            
            <button
              className="btn btn-secondary"
              onClick={() => {
                setStartDate('');
                setEndDate('');
                setQuickFilter('all');
                if (onChange) {
                  onChange('', '');
                }
              }}
            >
              Limpiar
            </button>
          </div>
        </div>

        {startDate && endDate && (
          <div className="date-summary">
            <p>
              Mostrando datos del <strong>{startDate}</strong> al <strong>{endDate}</strong>
            </p>
            <p className="date-difference">
              Período de {Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))} días
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DateRangePicker;