
import React, { useState } from 'react';
import './Sales.css';
import { Link } from 'react-router-dom';

const Sales = () => {

  const [showForm, setShowForm] = useState(false);

  const categories = [
    'Mobile Phone',
    'Accessories',
    'Recharge',
    'Mobile Service',
  ];

  const brands = [
    'Vivo',
    'Samsung',
    'Generic',
  ];

  const staffMembers = [
    'Admin (own name)',
    'Anu',
    'Rahul',
  ];

  const sales = [
    {
      id: 'S-1003',
      date: '12-04 12:05',
      staff: 'Anu',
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
      id: 'S-1002',
      date: '12-04 11:40',
      staff: 'Rahul',
      items: 'Vivo Y28 × 1',
      customer: 'Suresh · 98470 12345',
      total: '₹13,499',
      cash: '₹0',
      upi: '₹10,000',
      bank: '₹0',
      received: '₹10,000',
      balance: '₹3,499',
      status: 'Payment short',
    },
    {
      id: 'S-1001',
      date: '12-04 10:12',
      staff: 'Anu',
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

  // Current local date
  const today = new Date();
  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="sales-page">

      {/* Page Header */}
      <div className="sales-header">

        <div className="sales-heading">
          <h1>Sales</h1>

          <p>
            Short payments stay flagged until the balance is
            received. Staff edits are marked.
          </p>
        </div>

        <button
          type="button"
          className="sales-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add sale'}
        </button>

      </div>

      {/* Add Sale Form */}
      {showForm && (
        <div className="sales-form-container">

          <div className="sales-form-heading">
            <h2>Add sale</h2>

            <p>
              Prices come from the product master.
              Payments can be split by mode.
            </p>
          </div>

          {/* Sale Details */}
          <div className="sales-details-card">

            {/* Staff and Sale Date */}
            <div className="sales-details-row">

              <div className="sales-field">
                <label htmlFor="saleStaff">
                  Staff
                </label>

                <select id="saleStaff">
                  {staffMembers.map((staff) => (
                    <option key={staff} value={staff}>
                      {staff}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sales-field">
                <label htmlFor="saleDate">
                  Sale date
                </label>

                <input
                  type="date"
                  id="saleDate"
                  defaultValue={localDate}
                />
              </div>

            </div>

            {/* Product Selection */}
            <div className="sales-product-row">

              <div className="sales-field">
                <label htmlFor="saleCategory">
                  Category
                </label>

                <select id="saleCategory">
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sales-field">
                <label htmlFor="saleBrand">
                  Brand
                </label>

                <select id="saleBrand">
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sales-field">
                <label htmlFor="saleModel">
                  Model (price · stock)
                </label>

                <select id="saleModel">
                  <option value="P-0001">
                    6/128 · Vivo Y28 · ₹13,499 · stock 6
                  </option>

                  <option value="P-0002">
                    4/128 · Samsung A15 · ₹14,999 · stock 2
                  </option>

                  <option value="P-0003">
                    Type-C · USB Cable · ₹250 · stock 73
                  </option>

                  <option value="P-0004">
                    Universal · Silicone Case · ₹150 · stock 0
                  </option>

                  <option value="P-0005">
                    6.5 in · Tempered Glass · ₹99 · stock 40
                  </option>
                </select>
              </div>

              <div className="sales-field">
                <label htmlFor="saleQuantity">
                  Qty
                </label>

                <input
                  type="number"
                  id="saleQuantity"
                  defaultValue={1}
                  min={1}
                />
              </div>

              <button
                type="button"
                className="sales-secondary-btn sales-add-item-btn"
              >
                Add item
              </button>

            </div>

          </div>

          {/* Payment Section */}
          <div className="sales-payment-card">

            <h3>Payment</h3>

            <div className="sales-payment-row">

              <div className="sales-field">
                <label htmlFor="saleCash">
                  Cash
                </label>

                <input
                  type="number"
                  id="saleCash"
                  defaultValue={0}
                  min={0}
                  step="0.01"
                />
              </div>

              <div className="sales-field">
                <label htmlFor="saleUpi">
                  GPay / UPI
                </label>

                <input
                  type="number"
                  id="saleUpi"
                  defaultValue={0}
                  min={0}
                  step="0.01"
                />
              </div>

              <div className="sales-field">
                <label htmlFor="saleBank">
                  Bank
                </label>

                <input
                  type="number"
                  id="saleBank"
                  defaultValue={0}
                  min={0}
                  step="0.01"
                />
              </div>

            </div>

            <div className="sales-submit-row">
              <button
                type="button"
                className="sales-primary-btn"
              >
                Submit sale
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Sales History */}
      <div className="sales-list-container">

        {/* Date Filters */}
        <div className="sales-date-filters">

          <div className="sales-field sales-date-field">
            <label htmlFor="salesFromDate">
              From date
            </label>

            <input
              type="date"
              id="salesFromDate"
              defaultValue={localDate}
            />
          </div>

          <div className="sales-field sales-date-field">
            <label htmlFor="salesToDate">
              To date
            </label>

            <input
              type="date"
              id="salesToDate"
              defaultValue={localDate}
            />
          </div>

          <div className="sales-quick-filters">

            <button
              type="button"
              className="sales-secondary-btn"
            >
              Today
            </button>

            <button
              type="button"
              className="sales-secondary-btn"
            >
              Last 7 days
            </button>

            <button
              type="button"
              className="sales-secondary-btn"
            >
              This month
            </button>

          </div>

        </div>

        {/* Staff and Status Filters */}
        <div className="sales-other-filters">

          <div className="sales-field">
            <label htmlFor="filterStaff">
              Staff
            </label>

            <select id="filterStaff">
              <option value="">All</option>

              {staffMembers.map((staff) => (
                <option key={staff} value={staff}>
                  {staff}
                </option>
              ))}
            </select>
          </div>

          <div className="sales-field">
            <label htmlFor="filterSaleStatus">
              Status
            </label>

            <select id="filterSaleStatus">
              <option value="">All</option>
              <option value="Paid">Paid</option>
              <option value="Payment short">
                Payment short
              </option>
            </select>
          </div>

        </div>

        {/* Sales Table */}
        <div className="sales-table-wrapper">

          <table className="sales-table">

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
                <th aria-label="Actions"></th>
              </tr>
            </thead>

            <tbody>

              {sales.map((sale) => (
                <tr key={sale.id}>

                  <td>{sale.id}</td>

                  <td>{sale.date}</td>

                  <td>{sale.staff}</td>

                  <td>
                    <div className="sales-item-name">
                      {sale.items}
                    </div>

                    {sale.customer && (
                      <div className="sales-customer">
                        {sale.customer}
                      </div>
                    )}
                  </td>

                  <td>{sale.total}</td>

                  <td>
                    <div className="sales-payment-split">
                      <span>Cash: {sale.cash}</span>
                      <span>UPI: {sale.upi}</span>
                      <span>Bank: {sale.bank}</span>
                    </div>
                  </td>

                  <td>{sale.received}</td>

                  <td>{sale.balance}</td>

                  <td>
                    <span
                      className={`sales-status ${
                        sale.status === 'Paid'
                          ? 'sales-status-paid'
                          : 'sales-status-short'
                      }`}
                    >
                      {sale.status}
                    </span>
                  </td>

                  <td>
                    {sale.status === 'Payment short' && (
                      <Link to={'/admin/receive_payments'}>
                        <button
                          type="button"
                          className="sales-receive-btn"
                        >
                          Receive balance
                        </button>
                      </Link>
                    )}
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

export default Sales;
