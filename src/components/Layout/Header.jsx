import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaBell, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const pageTitles = {
    '/dashboard': 'Dashboard',
    '/products': 'Gestión de Productos',
    '/reports': 'Reportes y Estadísticas',
    '/inventory': 'Control de Inventario',
    '/sales': 'Ventas',
    '/users': 'Gestión de Usuarios'
  };

  const currentPath = location.pathname;
  const pageTitle = pageTitles[currentPath] || 'Administración KFE';

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      
      localStorage.removeItem('adminToken');
      navigate('/login');
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <h1>{pageTitle}</h1>
        <p className="breadcrumb">
          Administración KFE / {pageTitle}
        </p>
      </div>
      
      <div className="header-right">
        <div className="user-info">
          <button className="btn-icon" title="Notificaciones">
            <FaBell />
            <span className="notification-badge">3</span>
          </button>
          
          <div className="user-profile">
            <FaUserCircle className="user-avatar" />
            <div className="user-details">
              <span className="user-name">Administrador</span>
              <span className="user-role">Administrador Principal</span>
            </div>
          </div>
          
          <button 
            className="btn btn-outline btn-sm"
            onClick={handleLogout}
            title="Cerrar sesión"
          >
            <FaSignOutAlt />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;