
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/staff',
    },
    {
      name: 'My Sales',
      path: '/staff/my_sales',
    },
    {
      name: 'Pending Sales',
      path: '/staff/pending_sales',
    },
    {
      name: 'Opening & Closing',
      path: '/staff/opening_closing',
    },
  ];

  return (
    <aside className="staff-sidebar">

      {/* Logo */}
      <div className="staff-sidebar-logo">
        <span>Mobile</span>
        <span className="staff-logo-highlight">Plaza</span>
      </div>

      {/* Navigation */}
      <nav className="staff-sidebar-navigation">

        <p className="staff-sidebar-section-title">
          Workspace
        </p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/staff'}
            className={({ isActive }) =>
              `staff-sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            {item.name}
          </NavLink>
        ))}

      </nav>

      {/* Logout Button */}
      <div className="staff-sidebar-logout">

        <button
          type="button"
          className="staff-logout-button"
        >
          <span>↪</span>
          Logout
        </button>

      </div>

     

    </aside>
  );
};

export default Sidebar;
