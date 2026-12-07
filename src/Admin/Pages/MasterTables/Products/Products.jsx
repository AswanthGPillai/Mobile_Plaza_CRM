
import React, { useState } from 'react';
import './Product.css';
import { Link } from 'react-router-dom';

const Products = () => {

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
      category: 'Mobile Phone',
      brand: 'Vivo',
      model: '6/128',
      price: '₹13,499',
      stock: 6,
      status: 'In stock',
    },
    {
      code: 'P-0002',
      name: 'Samsung A15',
      category: 'Mobile Phone',
      brand: 'Samsung',
      model: '4/128',
      price: '₹14,999',
      stock: 2,
      status: 'Low stock',
    },
    {
      code: 'P-0003',
      name: 'USB Cable',
      category: 'Accessories',
      brand: 'Generic',
      model: 'Type-C',
      price: '₹250',
      stock: 73,
      status: 'In stock',
    },
    {
      code: 'P-0004',
      name: 'Silicone Case',
      category: 'Accessories',
      brand: 'Generic',
      model: 'Universal',
      price: '₹150',
      stock: 0,
      status: 'Out of stock',
    },
    {
      code: 'P-0005',
      name: 'Tempered Glass',
      category: 'Accessories',
      brand: 'Generic',
      model: '6.5 in',
      price: '₹99',
      stock: 40,
      status: 'In stock',
    },
  ];

  return (
    <div className="products-page">

      {/* Page Header */}
      <div className="products-header">

        <div className="products-heading">
          <h1>Products</h1>

          <p>
            Stock levels are shown here. Low and out-of-stock
            items are marked.
          </p>
        </div>

        <button
          type="button"
          className="products-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add product'}
        </button>

      </div>

      {/* Add Product Form */}
      {showForm && (
        <div className="products-form-container">

          <div className="products-form-heading">
            <h2>Add product</h2>

            <p>
              There is no stock field here. A new product starts
              at 0 stock; add stock from the product list
              afterwards.
            </p>
          </div>

          <div className="products-form">

            {/* First Row */}
            <div className="products-form-row products-first-row">

              <div className="products-field">
                <label htmlFor="productCode">
                  Product code
                </label>

                <input
                  type="text"
                  id="productCode"
                  value="Auto"
                  readOnly
                />
              </div>

              <div className="products-field">
                <label htmlFor="productName">
                  Product name
                </label>

                <input
                  type="text"
                  id="productName"
                />
              </div>

              <div className="products-field">
                <label htmlFor="productCategory">
                  Category
                </label>

                <select id="productCategory">
                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Second Row */}
            <div className="products-form-row products-second-row">

              <div className="products-field">
                <label htmlFor="productBrand">
                  Brand
                </label>

                <select id="productBrand">
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="products-field">
                <label htmlFor="productModel">
                  Model / variant
                </label>

                <input
                  type="text"
                  id="productModel"
                />
              </div>

              <div className="products-field">
                <label htmlFor="sellingPrice">
                  Selling price
                </label>

                <input
                  type="number"
                  id="sellingPrice"
                  min="0"
                  step="0.01"
                />
              </div>

            </div>

            {/* Description */}
            <div className="products-field">
              <label htmlFor="productDescription">
                Description (optional)
              </label>

              <input
                type="text"
                id="productDescription"
              />
            </div>

            {/* Form Buttons */}
            <div className="products-form-actions">

              <button
                type="button"
                className="products-primary-btn"
              >
                Save product
              </button>

              <button
                type="button"
                className="products-secondary-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Product List */}
      <div className="products-list-container">

        {/* Search and Filters */}
        <div className="products-filters">

          <div className="products-field">
            <label htmlFor="productSearch">
              Search
            </label>

            <input
              type="search"
              id="productSearch"
              placeholder="Name, code, brand or model"
            />
          </div>

          <div className="products-field">
            <label htmlFor="filterCategory">
              Category
            </label>

            <select id="filterCategory">
              <option value="">All</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="products-field">
            <label htmlFor="filterBrand">
              Brand
            </label>

            <select id="filterBrand">
              <option value="">All</option>

              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div className="products-field">
            <label htmlFor="filterStock">
              Stock
            </label>

            <select id="filterStock">
              <option value="">All</option>
              <option value="in-stock">In stock</option>
              <option value="low-stock">Low stock</option>
              <option value="out-of-stock">Out of stock</option>
            </select>
          </div>

        </div>

        {/* Products Table */}
        <div className="products-table-wrapper">

          <table className="products-table">

            <thead>
              <tr>
                <th>Code</th>
                <th>Product</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Model</th>
                <th>Price</th>
                <th>Current stock</th>
                <th>Stock status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {products.map((product) => {

                const stockClass =
                  product.status === 'Out of stock'
                    ? 'out-of-stock'
                    : product.status === 'Low stock'
                    ? 'low-stock'
                    : 'in-stock';

                return (
                  <tr
                    key={product.code}
                    className={`products-row-${stockClass}`}
                  >

                    <td>{product.code}</td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{product.brand}</td>
                    <td>{product.model}</td>
                    <td>{product.price}</td>

                    <td className="products-stock-value">
                      {product.stock}
                    </td>

                    <td>
                      <span
                        className={`products-stock-status ${stockClass}`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td>
                      <div className="products-table-actions">

                       <Link to={'/admin/stock'}>
                          <button
                            type="button"
                            className={`products-stock-btn ${
                              stockClass !== 'in-stock'
                                ? 'products-stock-highlight'
                                : ''
                            }`}
                          >
                            Add stock
                          </button>
                       </Link>

                        <button
                          type="button"
                          className="products-edit-btn"
                        >
                          Edit
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Products;
