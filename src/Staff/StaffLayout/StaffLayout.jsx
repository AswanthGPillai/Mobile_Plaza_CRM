
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../Components/Sidebar/Sidebar';
import './StaffLayout.css';
import StaffRoute from '../../Router/StaffRoute';

const StaffLayout = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const location = useLocation();

  // Close sidebar when navigating to another page
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="staff-layout">

      {/* Mobile Header */}
      <header className="staff-mobile-header">

        <button
          type="button"
          className="staff-menu-toggle"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          aria-label="Toggle sidebar"
          aria-expanded={isSidebarOpen}
        >
          {isSidebarOpen ? '✕' : '☰'}
        </button>

        <div className="staff-mobile-logo">
          <span>Mobile</span>
          <span>Plaza</span>
        </div>

      </header>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="staff-sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`staff-layout-sidebar ${
          isSidebarOpen ? 'sidebar-open' : ''
        }`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="staff-layout-content">
        <StaffRoute />
      </main>

    </div>
  );
};

export default StaffLayout;
