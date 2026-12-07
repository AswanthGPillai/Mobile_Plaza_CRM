
import React, { useState } from 'react';
import './ExpenseCategory.css';

const ExpenseCategory = () => {

  const [showForm, setShowForm] = useState(false);

  const expenseCategories = [
    { id: 1, name: 'Rent', status: 'Active' },
    { id: 2, name: 'Electricity', status: 'Active' },
    { id: 3, name: 'Water', status: 'Active' },
    { id: 4, name: 'Food', status: 'Active' },
  ];

  return (
    <div className="expense-category-page">

      {/* Page Header */}
      <div className="expense-category-header">

        <div className="expense-category-heading">
          <h1>Expense categories</h1>
          <p>Used when recording expenses.</p>
        </div>

        <button
          type="button"
          className="expense-category-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add expense category'}
        </button>

      </div>

      {/* Add Expense Category Form */}
      {showForm && (
        <div className="expense-category-form-container">

          <h2>Add expense category</h2>

          <div className="expense-category-form-group">

            <label htmlFor="expenseCategoryName">
              Category name
            </label>

            <div className="expense-category-input-row">

              <input
                type="text"
                id="expenseCategoryName"
                className="expense-category-input"
              />

              <button
                type="button"
                className="expense-category-primary-btn expense-category-save-btn"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Expense Category Table */}
      <div className="expense-category-table-container">

        <table className="expense-category-table">

          <thead>
            <tr>
              <th>Category name</th>
              <th>Status</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>

          <tbody>

            {expenseCategories.map((category) => (
              <tr key={category.id}>

                <td>{category.name}</td>

                <td>
                  <span className="expense-category-status">
                    {category.status}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="expense-category-deactivate-btn"
                  >
                    Deactivate
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ExpenseCategory;
