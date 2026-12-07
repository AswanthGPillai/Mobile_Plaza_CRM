import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../Admin/Pages/Dashboard/Dashboard'
import Category from '../Admin/Pages/MasterTables/Category/Category'
import Brands from '../Admin/Pages/MasterTables/Brands/Brands'
import Products from '../Admin/Pages/MasterTables/Products/Products'
import ExpenseCategory from '../Admin/Pages/MasterTables/ExpenseCategory/ExpenseCategory'
import Sales from '../Admin/Pages/BusinessOperations/Sales/Sales'
import ReceivePayment from '../Admin/Pages/BusinessOperations/ReceivePayment/ReceivePayment'
import Expenses from '../Admin/Pages/BusinessOperations/Expenses/Expenses'
import Incentive from '../Admin/Pages/BusinessOperations/Incentive/Incentive'
import OpeningClosing from '../Admin/Pages/BusinessOperations/Opening&Closing/OpeningClosing'
import StaffRegistration from '../Admin/Pages/StaffRegistration/StaffRegistration'
import SalesReport from '../Admin/Pages/SalesReport/SalesReport'
import Stock from '../Admin/Pages/BusinessOperations/Stock/Stock'

const AdminRoute = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/category" element={<Category />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/products" element={<Products />} />
        <Route path="/stock" element={<Stock />} />
        <Route path="/expense_category" element={<ExpenseCategory />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/receive_payments" element={<ReceivePayment />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/incentive" element={<Incentive />} />
        <Route path="/opening_closing" element={<OpeningClosing />} />
        <Route path="/staff_registration" element={<StaffRegistration />} />
        <Route path="/sales_report" element={<SalesReport />} />
      </Routes>
    </div>
  )
}

export default AdminRoute