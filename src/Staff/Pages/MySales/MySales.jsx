
import React, { useState } from 'react';
import './MySales.css';

const MySales = () => {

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

  const products = [
    {
      code: 'P-0001',
      name: 'Vivo Y28',
      model: '6/128',
      price: '₹13,499',
      stock: 6,
    },
    {
      code: 'P-0002',
      name: 'Samsung A15',
      model: '4/128',
      price: '₹14,999',
      stock: 2,
    },
    {
      code: 'P-0003',
      name: 'USB Cable',
      model: 'Type-C',
      price: '₹250',
      stock: 73,
    },
    {
      code: 'P-0004',
      name: 'Silicone Case',
      model: 'Universal',
      price: '₹150',
      stock: 0,
    },
    {
      code: 'P-0005',
      name: 'Tempered Glass',
      model: '6.5 in',
      price: '₹99',
      stock: 40,
    },
  ];

  const sales = [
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
      locked: true,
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
      locked: true,
    },
  ];

  // Current local date
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="my-sales-page">

      {/* Page Header */}
      <div className="my-sales-header">

        <div className="my-sales-heading">

          <h1>My sales</h1>

          <p>
            Filter your sales by date. You can edit a sale
            for 30 minutes after submitting it.
          </p>

        </div>

        <button
          type="button"
          className="my-sales-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add sale'}
        </button>

      </div>

      {/* Add Sale Form */}
      {showForm && (
        <div className="my-sales-form-container">

          <div className="my-sales-form-heading">

            <h2>Add sale</h2>

            <p>
              Prices come from the product master.
              Payments can be split by mode.
            </p>

          </div>

          {/* Product Selection */}
          <div className="my-sales-product-card">

            <div className="my-sales-product-row">

              {/* Category */}
              <div className="my-sales-field">

                <label htmlFor="mySaleCategory">
                  Category
                </label>

                <select id="mySaleCategory">

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}

                </select>

              </div>

              {/* Brand */}
              <div className="my-sales-field">

                <label htmlFor="mySaleBrand">
                  Brand
                </label>

                <select id="mySaleBrand">

                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}

                </select>

              </div>

              {/* Model */}
              <div className="my-sales-field">

                <label htmlFor="mySaleModel">
                  Model (price · stock)
                </label>

                <select id="mySaleModel">

                  {products.map((product) => (
                    <option
                      key={product.code}
                      value={product.code}
                    >
                      {product.model} · {product.name} ·{' '}
                      {product.price} · stock {product.stock}
                    </option>
                  ))}

                </select>

              </div>

              {/* Quantity */}
              <div className="my-sales-field">

                <label htmlFor="mySaleQuantity">
                  Qty
                </label>

                <input
                  type="number"
                  id="mySaleQuantity"
                  defaultValue={1}
                  min={1}
                />

              </div>

              {/* Add Item Button */}
              <button
                type="button"
                className="my-sales-secondary-btn my-sales-add-item-btn"
              >
                Add item
              </button>

            </div>

          </div>

          {/* Payment Section */}
          <div className="my-sales-payment-card">

            <h3>Payment</h3>

            <div className="my-sales-payment-row">

              {/* Cash */}
              <div className="my-sales-field">

                <label htmlFor="mySaleCash">
                  Cash
                </label>

                <input
                  type="number"
                  id="mySaleCash"
                  defaultValue={0}
                  min={0}
                  step="0.01"
                />

              </div>

              {/* GPay / UPI */}
              <div className="my-sales-field">

                <label htmlFor="mySaleUpi">
                  GPay / UPI
                </label>

                <input
                  type="number"
                  id="mySaleUpi"
                  defaultValue={0}
                  min={0}
                  step="0.01"
                />

              </div>

              {/* Bank */}
              <div className="my-sales-field">

                <label htmlFor="mySaleBank">
                  Bank
                </label>

                <input
                  type="number"
                  id="mySaleBank"
                  defaultValue={0}
                  min={0}
                  step="0.01"
                />

              </div>

            </div>

            {/* Submit Button */}
            <div className="my-sales-submit-row">

              <button
                type="button"
                className="my-sales-primary-btn"
              >
                Submit sale
              </button>

            </div>

          </div>

        </div>
      )}

      {/* My Sales History */}
      <div className="my-sales-list-container">

        {/* Date Filters */}
        <div className="my-sales-date-filters">

          <div className="my-sales-field my-sales-date-field">

            <label htmlFor="mySalesFromDate">
              From date
            </label>

            <input
              type="date"
              id="mySalesFromDate"
              defaultValue={localDate}
            />

          </div>

          <div className="my-sales-field my-sales-date-field">

            <label htmlFor="mySalesToDate">
              To date
            </label>

            <input
              type="date"
              id="mySalesToDate"
              defaultValue={localDate}
            />

          </div>

          {/* Quick Date Filters */}
          <div className="my-sales-quick-filters">

            <button
              type="button"
              className="my-sales-secondary-btn"
            >
              Today
            </button>

            <button
              type="button"
              className="my-sales-secondary-btn"
            >
              Last 7 days
            </button>

            <button
              type="button"
              className="my-sales-secondary-btn"
            >
              This month
            </button>

          </div>

        </div>

        {/* Sales Table */}
        <div className="my-sales-table-wrapper">

          <table className="my-sales-table">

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
                <th aria-label="Actions"></th>
              </tr>
            </thead>

            <tbody>

              {sales.map((sale) => (
                <tr key={sale.id}>

                  <td>{sale.id}</td>

                  <td>{sale.date}</td>

                  <td>{sale.items}</td>

                  <td>{sale.total}</td>

                  <td>

                    <div className="my-sales-payment-split">

                      <span>Cash: {sale.cash}</span>

                      <span>UPI: {sale.upi}</span>

                      <span>Bank: {sale.bank}</span>

                    </div>

                  </td>

                  <td>{sale.received}</td>

                  <td>{sale.balance}</td>

                  <td>

                    <span
                      className={`my-sales-status ${
                        sale.status === 'Paid'
                          ? 'my-sales-status-paid'
                          : 'my-sales-status-pending'
                      }`}
                    >
                      {sale.status}
                    </span>

                  </td>

                  {/* Edit / Locked Status */}
                  <td>

                    {sale.locked ? (
                      <span className="my-sales-locked">
                        Locked · ask Admin
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="my-sales-edit-btn"
                      >
                        Edit
                      </button>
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

export default MySales;
