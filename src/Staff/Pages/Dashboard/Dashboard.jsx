
import React from 'react';
import './Dashboard.css';

const Dashboard = () => {

  const summaryCards = [
    {
      id: 1,
      title: 'Sales today',
      value: '₹947',
    },
    {
      id: 2,
      title: 'Transactions',
      value: '2',
    },
    {
      id: 3,
      title: 'Accessory quantity',
      value: '7',
    },
    {
      id: 4,
      title: 'My incentive',
      value: '₹300',
      status: 'Assigned, unpaid',
    },
  ];

  const transactions = [
    {
      id: 'S-0999',
      date: '12-03 16:20',
      items: 'Samsung A15 × 1',
      total: '₹14,999',
      cash: '₹0',
      upi: '₹14,999',
      bank: '₹0',
      received: '₹14,999',
      balance: '₹0',
      status: 'Paid',
    },
    {
      id: 'S-1003',
      date: '12-04 12:05',
      items: 'Tempered Glass × 3',
      total: '₹297',
      cash: '₹297',
      upi: '₹0',
      bank: '₹0',
      received: '₹297',
      balance: '₹0',
      status: 'Paid',
    },
    {
      id: 'S-1001',
      date: '12-04 10:12',
      items: 'USB Cable × 2, Silicone Case × 1',
      total: '₹650',
      cash: '₹200',
      upi: '₹450',
      bank: '₹0',
      received: '₹650',
      balance: '₹0',
      status: 'Paid',
    },
  ];

  return (
    <div className="staff-dashboard-page">

     

      {/* Page Header */}
      <div className="staff-dashboard-header">

        <h1>Dashboard</h1>

        <p>Your own sales for today.</p>

      </div>

      {/* Summary Cards */}
      <div className="staff-dashboard-summary">

        {summaryCards.map((card) => (
          <div
            className="staff-dashboard-summary-card"
            key={card.id}
          >

            <p className="staff-dashboard-card-title">
              {card.title}
            </p>

            <h2 className="staff-dashboard-card-value">
              {card.value}
            </h2>

            {card.status && (
              <span className="staff-dashboard-incentive-status">
                {card.status}
              </span>
            )}

          </div>
        ))}

      </div>

      {/* Recent Transactions */}
      <div className="staff-dashboard-transactions">

        <h2>Recent transactions</h2>

        <div className="staff-dashboard-table-wrapper">

          <table className="staff-dashboard-table">

            <thead>
              <tr>
                <th>Sale no.</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment split</th>
                <th>Received</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {transactions.map((transaction) => (
                <tr key={transaction.id}>

                  <td>{transaction.id}</td>

                  <td>{transaction.date}</td>

                  <td>{transaction.items}</td>

                  <td>{transaction.total}</td>

                  <td>

                    <div className="staff-dashboard-payment-split">

                      <span>Cash: {transaction.cash}</span>

                      <span>UPI: {transaction.upi}</span>

                      <span>Bank: {transaction.bank}</span>

                    </div>

                  </td>

                  <td>{transaction.received}</td>

                  <td>{transaction.balance}</td>

                  <td>

                    <span
                      className={`staff-dashboard-status ${
                        transaction.status === 'Paid'
                          ? 'staff-dashboard-status-paid'
                          : 'staff-dashboard-status-pending'
                      }`}
                    >
                      {transaction.status}
                    </span>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
