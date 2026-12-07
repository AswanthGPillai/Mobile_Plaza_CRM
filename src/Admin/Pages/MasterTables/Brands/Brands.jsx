
import React, { useState } from 'react';
import './Brands.css';

const Brands = () => {

  const [showForm, setShowForm] = useState(false);

  const brands = [
    { id: 'B-001', name: 'Vivo', status: 'Active' },
    { id: 'B-002', name: 'Samsung', status: 'Active' },
    { id: 'B-003', name: 'Generic', status: 'Active' },
  ];

  return (
    <div className="brands-page">

      {/* Page Header */}
      <div className="brands-header">

        <div className="brands-heading">
          <h1>Brands</h1>
          <p>Brand list used by products.</p>
        </div>

        <button
          type="button"
          className="brands-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add brand'}
        </button>

      </div>

      {/* Add Brand Form */}
      {showForm && (
        <div className="brands-form-container">

          <h2>Add brand</h2>

          <div className="brands-form-group">

            <label htmlFor="brandName">
              Brand name
            </label>

            <div className="brands-input-row">

              <input
                type="text"
                id="brandName"
                className="brands-input"
              />

              <button
                type="button"
                className="brands-primary-btn brands-save-btn"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Brands Table */}
      <div className="brands-table-container">

        <table className="brands-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Brand name</th>
              <th>Status</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>

          <tbody>

            {brands.map((brand) => (
              <tr key={brand.id}>

                <td>{brand.id}</td>

                <td>{brand.name}</td>

                <td>
                  <span className="brands-status">
                    {brand.status}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="brands-deactivate-btn"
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

export default Brands;
