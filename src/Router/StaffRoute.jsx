import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../Staff/Pages/Dashboard/Dashboard'
import MySales from '../Staff/Pages/MySales/MySales'
import PendingSales from '../Staff/Pages/PendingSales/PendingSales'
import OpeningClosing from '../Staff/Pages/Opening&Closing/OpeningClosing'
import ReceivePayment from '../Staff/Pages/ReceivePayment/ReceivePayment'

const StaffRoute = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="my_sales/" element={<MySales />} />
        <Route path="pending_sales/" element={<PendingSales />} />
        <Route path="opening_closing/" element={<OpeningClosing />} />
        <Route path="receive_payments/" element={<ReceivePayment />} />
      </Routes>
    </div>
  )
}

export default StaffRoute