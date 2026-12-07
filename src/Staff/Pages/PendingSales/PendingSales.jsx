
import React from 'react';
import { Link } from 'react-router-dom';
import './PendingSales.css';

const PendingSales = () => {

  const pendingSales = [
    {
      id: 'S-1002',
      customerName: 'Suresh',
      product: 'Vivo Y28',
      quantity: 1,
      totalAmount: '₹13,499',
      receivedAmount: '₹10,000',
      pendingAmount: '₹3,499',
    },
  ];

  return (
    <div className="pending-sales-page">

      {/* Page Header */}
      <div className="pending-sales-header">

        <h1>Pending Sales</h1>

        <p>
          Sales with an outstanding customer balance.
          Record additional payments using Receive Payment.
        </p>

      </div>

      {/* Pending Sales Container */}
      <div className="pending-sales-container">

        <div className="pending-sales-table-wrapper">

          <table className="pending-sales-table">

            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Total Amount</th>
                <th>Received Amount</th>
                <th>Pending Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {pendingSales.map((sale) => (
                <tr key={sale.id}>

                  <td>{sale.customerName}</td>

                  <td>{sale.product}</td>

                  <td>{sale.quantity}</td>

                  <td>{sale.totalAmount}</td>

                  <td>{sale.receivedAmount}</td>

                  <td>{sale.pendingAmount}</td>

                  <td>

                    <Link
                      to="/staff/receive_payments"
                      state={{ saleId: sale.id }}
                      className="pending-sales-receive-btn"
                    >
                      Receive Payment
                    </Link>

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

export default PendingSales;
