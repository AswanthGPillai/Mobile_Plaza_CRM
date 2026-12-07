
import React from 'react';
import { Link } from 'react-router-dom';
import './ReceivePayment.css';

const ReceivePayment = () => {

  // Sample customer and sale details
  const saleDetails = {
    saleNumber: 'S-1002',
    customerName: 'Suresh',
    customerMobile: '98470 12345',
    product: 'Vivo Y28',
    quantity: 1,
    productAmount: '₹13,499',
    totalAmount: '₹13,499',
    previouslyReceived: '₹10,100',
    pendingAmount: '₹3,399',
  };

  // Sample payment history
  const paymentHistory = [
    {
      id: 1,
      date: '2026-12-04',
      cash: '₹100',
      upi: '₹0',
      bank: '₹0',
      totalReceived: '₹100',
    },
  ];

  return (
    <div className="staff-rp-page">

      {/* Page Header */}
      <div className="staff-rp-header">

        <h1>Receive Payment</h1>

        <p>
          Record a customer payment against this pending sale.
        </p>

      </div>

      {/* Customer and Sale Details */}
      <div className="staff-rp-card">

        <h2>Customer &amp; Sale Details</h2>

        <div className="staff-rp-details">

          <div className="staff-rp-detail-row">
            <span>Sale number</span>
            <span>{saleDetails.saleNumber}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>Customer Name</span>
            <span>{saleDetails.customerName}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>Customer Mobile</span>
            <span>{saleDetails.customerMobile}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>Product</span>
            <span>{saleDetails.product}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>Total Quantity</span>
            <span>{saleDetails.quantity}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>
              {saleDetails.product} × {saleDetails.quantity}
            </span>

            <span>{saleDetails.productAmount}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>Total Amount</span>
            <span>{saleDetails.totalAmount}</span>
          </div>

          <div className="staff-rp-detail-row">
            <span>Previously Received</span>
            <span>{saleDetails.previouslyReceived}</span>
          </div>

          <div className="staff-rp-detail-row">

            <span>Pending Amount</span>

            <span className="staff-rp-pending-amount">
              {saleDetails.pendingAmount}
            </span>

          </div>

        </div>

      </div>

      {/* Payment Section */}
      <div className="staff-rp-card">

        <h2>Payment</h2>

        <div className="staff-rp-payment-grid">

          {/* Cash */}
          <div className="staff-rp-field">

            <label htmlFor="staffReceiveCash">
              Cash
            </label>

            <input
              type="number"
              id="staffReceiveCash"
              defaultValue={0}
              min={0}
              step="0.01"
            />

          </div>

          {/* GPay / UPI */}
          <div className="staff-rp-field">

            <label htmlFor="staffReceiveUpi">
              GPay / UPI
            </label>

            <input
              type="number"
              id="staffReceiveUpi"
              defaultValue={0}
              min={0}
              step="0.01"
            />

          </div>

          {/* Bank */}
          <div className="staff-rp-field">

            <label htmlFor="staffReceiveBank">
              Bank
            </label>

            <input
              type="number"
              id="staffReceiveBank"
              defaultValue={0}
              min={0}
              step="0.01"
            />

          </div>

        </div>

        {/* Payment Information */}
        <div className="staff-rp-info">
          Total received payment cannot exceed the pending
          balance of {saleDetails.pendingAmount}.
        </div>

        {/* Save Payment Button */}
        <button
          type="button"
          className="staff-rp-primary-btn"
        >
          Save Received Payment
        </button>

      </div>

      {/* Payment History */}
      <div className="staff-rp-card">

        <h2>Payment History</h2>

        <div className="staff-rp-table-wrapper">

          <table className="staff-rp-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Cash</th>
                <th>Google Pay / UPI</th>
                <th>Bank</th>
                <th>Total received</th>
              </tr>
            </thead>

            <tbody>

              {paymentHistory.map((payment) => (
                <tr key={payment.id}>

                  <td>{payment.date}</td>

                  <td>{payment.cash}</td>

                  <td>{payment.upi}</td>

                  <td>{payment.bank}</td>

                  <td>{payment.totalReceived}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Back to Pending Sales */}
      <div className="staff-rp-footer">

        <Link
          to="/staff/pending_sales"
          className="staff-rp-secondary-btn"
        >
          Back to Pending Sales
        </Link>

      </div>

    </div>
  );
};

export default ReceivePayment;
