
import React from 'react';
import './Dashboard.css';
import { Link } from 'react-router-dom';

const Dashboard = () => {

  const stats = [
    { title: 'Sales today', value: '₹14,446' },
    { title: 'Transactions', value: '3' },
    { title: 'Expected cash', value: '₹76,650' },
    { title: 'Low / out of stock', value: '1 / 1' },
    { title: 'Short payments to review', value: '1' },
  ];

  const transactions = [
    {
      saleNo: 'S-0998',
      date: '12-02 09:50',
      staff: 'Rahul',
      items: 'Jio recharge × 1',
      total: '₹299',
      payment: ['Cash: ₹299', 'UPI: ₹0', 'Bank: ₹0'],
      received: '₹299',
      balance: '₹0',
      status: 'Paid',
    },
    {
      saleNo: 'S-0999',
      date: '12-03 16:20',
      staff: 'Anu',
      items: 'Samsung A15 × 1',
      total: '₹14,999',
      payment: ['Cash: ₹0', 'UPI: ₹14,999', 'Bank: ₹0'],
      received: '₹14,999',
      balance: '₹0',
      status: 'Paid',
    },
    {
      saleNo: 'S-1003',
      date: '12-04 12:05',
      staff: 'Anu',
      items: 'Tempered Glass × 3',
      total: '₹297',
      payment: ['Cash: ₹297', 'UPI: ₹0', 'Bank: ₹0'],
      received: '₹297',
      balance: '₹0',
      status: 'Paid',
    },
  ];

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Business overview for today.</p>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <p>{stat.title}</p>
            <h2>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="dashboard-panel quick-actions">
        <h3>Quick actions</h3>

        <div className="action-buttons">
          <Link to={'/admin/sales'}>
            <button className="new-sale-btn">
              New sale
            </button>
          </Link>
          <Link to={'/admin/opening_closing'}>
            <button className="close-day-btn">
              Close day
            </button>
          </Link>

        </div>
      </div>

      {/* Recent Transactions */}
      <div className="dashboard-panel transactions-panel">
        <h3>Recent transactions</h3>

        <div className="table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Sale no.</th>
                <th>Date</th>
                <th>Staff</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment split</th>
                <th>Received</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction, index) => (
                <tr key={index}>
                  <td>{transaction.saleNo}</td>
                  <td>{transaction.date}</td>
                  <td>{transaction.staff}</td>
                  <td>{transaction.items}</td>
                  <td>{transaction.total}</td>

                  <td>
                    <div className="payment-details">
                      {transaction.payment.map((item, i) => (
                        <span key={i}>{item}</span>
                      ))}
                    </div>
                  </td>

                  <td>{transaction.received}</td>
                  <td>{transaction.balance}</td>

                  <td>
                    <span className="status-paid">
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div >
  );
};

export default Dashboard;
