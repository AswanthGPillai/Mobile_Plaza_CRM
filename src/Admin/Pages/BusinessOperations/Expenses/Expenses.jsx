
import React, { useState } from 'react';
import './Expenses.css';

const Expenses = () => {

  const [showForm, setShowForm] = useState(false);

  const expenseCategories = [
    'Rent',
    'Electricity',
    'Water',
    'Food',
  ];

  const paymentMethods = [
    'Cash',
    'GPay / UPI',
    'Bank',
  ];

  const expenses = [
    {
      id: 1,
      date: '2026-12-04',
      category: 'Food',
      description: 'Tea and snacks',
      paidFrom: 'Cash',
      amount: '₹350',
    },
  ];

  // Current local date
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="expenses-page">

      {/* Page Header */}
      <div className="expenses-header">

        <div className="expenses-heading">
          <h1>Expenses</h1>

          <p>
            Record shop expenses. Cash expenses reduce the
            expected cash in Day Closing.
          </p>
        </div>

        <button
          type="button"
          className="expenses-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add expense'}
        </button>

      </div>

      {/* Add Expense Form */}
      {showForm && (
        <div className="expenses-form-container">

          <h2>Add expense</h2>

          {/* First Row */}
          <div className="expenses-form-grid">

            <div className="expenses-field">

              <label htmlFor="expenseDate">
                Date
              </label>

              <input
                type="date"
                id="expenseDate"
                defaultValue={localDate}
              />

            </div>

            <div className="expenses-field">

              <label htmlFor="expenseCategory">
                Expense category
              </label>

              <select id="expenseCategory">

                {expenseCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}

              </select>

            </div>

            <div className="expenses-field">

              <label htmlFor="expenseAmount">
                Amount
              </label>

              <input
                type="number"
                id="expenseAmount"
                min={0}
                step="0.01"
              />

            </div>

            <div className="expenses-field">

              <label htmlFor="expensePaidFrom">
                Paid from
              </label>

              <select id="expensePaidFrom">

                {paymentMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}

              </select>

            </div>

          </div>

          {/* Description and Save Button */}
          <div className="expenses-description-row">

            <div className="expenses-field">

              <label htmlFor="expenseDescription">
                Description
              </label>

              <input
                type="text"
                id="expenseDescription"
              />

            </div>

            <button
              type="button"
              className="expenses-primary-btn expenses-save-btn"
            >
              Save expense
            </button>

          </div>

        </div>
      )}

      {/* Expense History */}
      <div className="expenses-list-container">

        {/* Date Filters */}
        <div className="expenses-date-filters">

          <div className="expenses-field expenses-date-field">

            <label htmlFor="expensesFromDate">
              From date
            </label>

            <input
              type="date"
              id="expensesFromDate"
              defaultValue={localDate}
            />

          </div>

          <div className="expenses-field expenses-date-field">

            <label htmlFor="expensesToDate">
              To date
            </label>

            <input
              type="date"
              id="expensesToDate"
              defaultValue={localDate}
            />

          </div>

          {/* Quick Date Filters */}
          <div className="expenses-quick-filters">

            <button
              type="button"
              className="expenses-secondary-btn"
            >
              Today
            </button>

            <button
              type="button"
              className="expenses-secondary-btn"
            >
              Last 7 days
            </button>

            <button
              type="button"
              className="expenses-secondary-btn"
            >
              This month
            </button>

          </div>

        </div>

        {/* Expenses Table */}
        <div className="expenses-table-wrapper">

          <table className="expenses-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Paid from</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>

              {expenses.map((expense) => (
                <tr key={expense.id}>

                  <td>{expense.date}</td>

                  <td>{expense.category}</td>

                  <td>{expense.description}</td>

                  <td>{expense.paidFrom}</td>

                  <td>{expense.amount}</td>

                </tr>
              ))}

            </tbody>

            {/* Total Amount */}
            <tfoot>

              <tr>
                <td colSpan={4}>Total</td>
                <td>₹350</td>
              </tr>

            </tfoot>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Expenses;
