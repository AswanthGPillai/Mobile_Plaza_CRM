import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminRoute from './AdminRoute'
import StaffRoute from './StaffRoute'
import Login from '../Guest/Login/Login'
import AdminLayout from '../Admin/AdminLayout/AdminLayout'
import StaffLayout from '../Staff/StaffLayout/StaffLayout'

const MainRoute = () => {
    return (
        <div>
            <Routes>
                <Route path="admin/*" element={<AdminLayout />} />
                <Route path="staff/*" element={<StaffLayout />} />
                <Route path="/" element={<Login />} />
            </Routes>
        </div>
    )
}

export default MainRoute