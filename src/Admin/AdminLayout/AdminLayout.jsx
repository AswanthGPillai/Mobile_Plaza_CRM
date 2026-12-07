
import React from 'react';
import { Outlet } from 'react-router-dom';
import './AdminLayout.css';
import AdminRoute from '../../Router/AdminRoute';
import Sidebar from '../Components/Sidebar/Sidebar';

const AdminLayout = () => {
  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="admin-main-content">
        <AdminRoute />
      </main>

    </div>
  );
};

export default AdminLayout;
