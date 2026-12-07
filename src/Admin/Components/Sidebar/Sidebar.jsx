
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    {
      section: 'Overview',
      items: [
        { name: 'Dashboard', icon: '▦', path: '/admin' },
      ],
    },
    {
      section: 'Master Data',
      items: [
        { name: 'Categories', icon: '▤', path: '/admin/category' },
        { name: 'Brands', icon: '◇', path: '/admin/brands' },
        { name: 'Products', icon: '▣', path: '/admin/products' },
        { name: 'Expense categories', icon: '▧', path: '/admin/expense_category' },
      ],
    },
    {
      section: 'Business Operations',
      items: [
        { name: 'Sales', icon: '▣', path: '/admin/sales' },
        { name: 'Expenses', icon: '▤', path: '/admin/expenses' },
        { name: 'Opening & Closing', icon: '◷', path: '/admin/opening_closing' },
      ],
    },
    {
      section: 'Staff Management',
      items: [
        { name: 'Staff registration', icon: '♙', path: '/admin/staff_registration' },
      ],
    },
    {
      section: 'Reports',
      items: [
        { name: 'Sales report', icon: '▥', path: '/admin/sales_report' },
      ],
    },
  ];

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <span>Mobile</span>
        <span className="logo-highlight"> Plaza</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-navigation">
        {menuItems.map((group) => (
          <div className="sidebar-group" key={group.section}>

            <p className="sidebar-section-title">
              {group.section}
            </p>

            {group.items.map((item) => (
              <NavLink
                to={item.path}
                key={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="sidebar-icon">
                  {item.icon}
                </span>

                <span>{item.name}</span>
              </NavLink>
            ))}

          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="sidebar-bottom">
        <button className="logout-button">
          <span>↪</span>
          Logout
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
