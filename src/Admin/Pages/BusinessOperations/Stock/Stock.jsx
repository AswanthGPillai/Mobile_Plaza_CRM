
import React, { useState } from 'react';
import './Stock.css';

const Stock = () => {

  const [products, setProducts] = useState([
    {
      id: 'P-0002',
      name: 'Samsung A15',
      quantity: 2,
    },
    {
      id: 'P-0003',
      name: 'Vivo Y28',
      quantity: 5,
    },
    {
      id: 'P-0004',
      name: 'Redmi Note 13',
      quantity: 8,
    },
  ]);

  const [selectedProduct, setSelectedProduct] = useState('P-0002');
  const [quantity, setQuantity] = useState('');
  const [date, setDate] = useState(
    new Date().toLocaleDateString('en-CA')
  );
  const [message, setMessage] = useState('');

  const currentProduct = products.find(
    (product) => product.id === selectedProduct
  );

  const handleProductChange = (e) => {
    setSelectedProduct(e.target.value);
    setMessage('');
  };

  const handleSave = (e) => {
    e.preventDefault();

    const addedQuantity = Number(quantity);

    if (!currentProduct) {
      setMessage('Please select a product.');
      return;
    }

    if (!quantity || !Number.isInteger(addedQuantity) || addedQuantity <= 0) {
      setMessage('Please enter a valid quantity.');
      return;
    }

    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === selectedProduct
          ? {
              ...product,
              quantity: product.quantity + addedQuantity,
            }
          : product
      )
    );

    setMessage(
      `${addedQuantity} stock added successfully to ${currentProduct.name}.`
    );

    setQuantity('');
  };

  return (
    <div className="stock-page">

      {/* Page Header */}
      <div className="stock-header">
        <h1>Add stock</h1>

        <p>
          Adds quantity to the product. The new total is calculated for you.
        </p>
      </div>

      {/* Add Stock Form */}
      <form className="stock-card" onSubmit={handleSave}>

        <div className="stock-form-grid">

          {/* Product */}
          <div className="stock-field">

            <label htmlFor="stockProduct">
              Product
            </label>

            <select
              id="stockProduct"
              value={selectedProduct}
              onChange={handleProductChange}
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} ({product.id})
                </option>
              ))}
            </select>

          </div>

          {/* Current Quantity */}
          <div className="stock-field">

            <label htmlFor="currentQuantity">
              Current quantity
            </label>

            <input
              type="number"
              id="currentQuantity"
              value={currentProduct?.quantity ?? 0}
              readOnly
              disabled
            />

          </div>

          {/* Add Quantity */}
          <div className="stock-field">

            <label htmlFor="stockQuantity">
              Quantity
            </label>

            <input
              type="number"
              id="stockQuantity"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                setMessage('');
              }}
              min="1"
              step="1"
            />

          </div>

          {/* Date */}
          <div className="stock-field">

            <label htmlFor="stockDate">
              Date
            </label>

            <input
              type="date"
              id="stockDate"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

          </div>

        </div>

        {/* New Total Preview */}
        {quantity && Number(quantity) > 0 && Number.isInteger(Number(quantity)) && (
          <div className="stock-total-preview">
            New total quantity:
            <strong>
              {(currentProduct?.quantity ?? 0) + Number(quantity)}
            </strong>
          </div>
        )}

        {/* Message */}
        {message && (
          <div
            className={`stock-message ${
              message.includes('successfully') ? 'success' : 'error'
            }`}
            role="status"
          >
            {message}
          </div>
        )}

        {/* Save Button */}
        <div className="stock-form-footer">

          <button
            type="submit"
            className="stock-primary-btn"
          >
            Save
          </button>

        </div>

      </form>

    </div>
  );
};

export default Stock;
