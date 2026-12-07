
import React from 'react';
import { Link } from 'react-router-dom';
import './ReceivePayment.css';

const ReceivePayment = () => {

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
    <div className="receive-payment-page">

      {/* Page Header */}
      <div className="receive-payment-header">
        <h1>Receive Payment</h1>

        <p>
          Record a customer payment against this pending sale.
        </p>
      </div>

      {/* Customer and Sale Details */}
      <div className="receive-payment-card">

        <h2>Customer &amp; Sale Details</h2>

        <div className="receive-payment-details">

          <div className="receive-payment-detail-row">
            <span>Sale number</span>
            <span>{saleDetails.saleNumber}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Customer Name</span>
            <span>{saleDetails.customerName}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Customer Mobile</span>
            <span>{saleDetails.customerMobile}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Product</span>
            <span>{saleDetails.product}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Total Quantity</span>
            <span>{saleDetails.quantity}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>
              {saleDetails.product} × {saleDetails.quantity}
            </span>

            <span>{saleDetails.productAmount}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Total Amount</span>
            <span>{saleDetails.totalAmount}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Previously Received</span>
            <span>{saleDetails.previouslyReceived}</span>
          </div>

          <div className="receive-payment-detail-row">
            <span>Pending Amount</span>

            <span className="receive-payment-pending">
              {saleDetails.pendingAmount}
            </span>
          </div>

        </div>

      </div>

      {/* Payment Section */}
      <div className="receive-payment-card">

        <h2>Payment</h2>

        <div className="receive-payment-input-grid">

          <div className="receive-payment-field">

            <label htmlFor="receiveCash">
              Cash
            </label>

            <input
              type="number"
              id="receiveCash"
              defaultValue={0}
              min={0}
              step="0.01"
            />

          </div>

          <div className="receive-payment-field">

            <label htmlFor="receiveUpi">
              GPay / UPI
            </label>

            <input
              type="number"
              id="receiveUpi"
              defaultValue={0}
              min={0}
              step="0.01"
            />

          </div>

          <div className="receive-payment-field">

            <label htmlFor="receiveBank">
              Bank
            </label>

            <input
              type="number"
              id="receiveBank"
              defaultValue={0}
              min={0}
              step="0.01"
            />

          </div>

        </div>

        {/* Payment Information */}
        <div className="receive-payment-info">
          Total received payment cannot exceed the pending
          balance of {saleDetails.pendingAmount}.
        </div>

        {/* Save Button */}
        <button
          type="button"
          className="receive-payment-primary-btn"
        >
          Save Received Payment
        </button>

      </div>

      {/* Payment History */}
      <div className="receive-payment-card">

        <h2>Payment History</h2>

        <div className="receive-payment-table-wrapper">

          <table className="receive-payment-table">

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

      {/* Back Button */}
      <div className="receive-payment-footer">

        <Link
          to="/admin/sales"
          className="receive-payment-secondary-btn"
        >
          Back to Pending Sales
        </Link>

      </div>

    </div>
  );
};

export default ReceivePayment;
