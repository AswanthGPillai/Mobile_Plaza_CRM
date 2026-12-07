
import React, { useState } from 'react';
import './Category.css';

const Category = () => {

  const [showForm, setShowForm] = useState(false);

  const categories = [
    { id: 1, name: 'Mobile Phone', status: 'Active' },
    { id: 2, name: 'Accessories', status: 'Active' },
    { id: 3, name: 'Recharge', status: 'Active' },
    { id: 4, name: 'Mobile Service', status: 'Active' },
  ];

  return (
    <div className="category-page">

      {/* Page Header */}
      <div className="category-header">

        <div className="category-heading">
          <h1>Categories</h1>
          <p>Category names used for products and sales.</p>
        </div>

        <button
          type="button"
          className="category-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add category'}
        </button>

      </div>

      {/* Add Category Form */}
      {showForm && (
        <div className="category-form-container">

          <h2>Add category</h2>

          <div className="category-form-group">

            <label htmlFor="categoryName">
              Category name
            </label>

            <div className="category-input-row">

              <input
                type="text"
                id="categoryName"
                className="category-input"
              />

              <button
                type="button"
                className="category-primary-btn category-save-btn"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Category Table */}
      <div className="category-table-container">

        <table className="category-table">

          <thead>
            <tr>
              <th>Category name</th>
              <th>Status</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>

                <td>{category.name}</td>

                <td>
                  <span className="category-status">
                    {category.status}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="category-deactivate-btn"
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

export default Category;
