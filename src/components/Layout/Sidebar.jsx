import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaCoffee, 
  FaChartBar,
  FaBox,
  FaShoppingCart,
  FaUser
} from 'react-icons/fa';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/products', icon: <FaCoffee />, label: 'Productos' },
    { path: '/reports', icon: <FaChartBar />, label: 'Reportes' },
    { path: '/inventory', icon: <FaBox />, label: 'Inventario' },
    { path: '/sales', icon: <FaShoppingCart />, label: 'Ventas' },
    { path: '/users', icon: <FaUser />, label: 'Usuarios' },
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <span>KFE Admin</span>
      </div>
      
      <ul className="menu">
        {menuItems.map(item => (
          <li key={item.path}>
            <NavLink 
              to={item.path} 
              className={({ isActive }) => 
                `menu-item ${isActive ? 'active' : ''}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;