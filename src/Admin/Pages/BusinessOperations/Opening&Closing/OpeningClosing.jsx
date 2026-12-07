
import React, { useState } from 'react';
import './OpeningClosing.css';

const OpeningClosing = () => {

  const [isOpeningSaved, setIsOpeningSaved] = useState(false);
  const [openingCash, setOpeningCash] = useState('50000');

  // Sample data
  const lastClosingCash = 50000;
  const cashReceipts = 27000;
  const cashExpenses = 350;

  const expectedClosingCash =
    Number(openingCash) + cashReceipts - cashExpenses;

  // Currency formatting
  const formatCurrency = (amount) => {
    return `₹${Number(amount).toLocaleString('en-IN')}`;
  };

  // Current local date
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="opening-closing-page">

      {/* Page Header */}
      <div className="opening-closing-header">

        <h1>Opening and closing balance</h1>

        <p>
          Record the cash in hand at the start and the end
          of the day. The last closing cash is carried
          forward as the suggested opening cash.
        </p>

      </div>

      {/* Opening Cash Section */}
      <div className="opening-closing-card">

        <h2>1. Opening cash · {localDate}</h2>

        <div className="opening-closing-detail-row">

          <span>Last closing cash</span>

          <span>
            {formatCurrency(lastClosingCash)}
          </span>

        </div>

        {!isOpeningSaved ? (

          /* Opening Cash Input */
          <div className="opening-closing-input-row">

            <div className="opening-closing-field">

              <label htmlFor="openingCash">
                Opening cash (yesterday’s closing was{' '}
                {formatCurrency(lastClosingCash)})
              </label>

              <input
                type="number"
                id="openingCash"
                value={openingCash}
                min={0}
                onChange={(e) => setOpeningCash(e.target.value)}
              />

            </div>

            <button
              type="button"
              className="opening-closing-primary-btn opening-save-btn"
              onClick={() => setIsOpeningSaved(true)}
            >
              Save opening
            </button>

          </div>

        ) : (

          /* Saved Opening Cash Details */
          <div className="opening-closing-saved">

            <div className="opening-closing-detail-row">

              <span>Opening cash</span>

              <span>
                {formatCurrency(openingCash)}
              </span>

            </div>

            <p className="opening-closing-entered">
              Entered by Admin
            </p>

          </div>

        )}

      </div>

      {/* Closing Cash Section */}
      {isOpeningSaved && (
        <div className="opening-closing-card">

          <h2>2. Closing cash</h2>

          {/* Closing Cash Details */}
          <div className="opening-closing-details">

            <div className="opening-closing-detail-row">

              <span>Opening cash</span>

              <span>
                {formatCurrency(openingCash)}
              </span>

            </div>

            <div className="opening-closing-detail-row">

              <span>Cash receipts</span>

              <span>
                {formatCurrency(cashReceipts)}
              </span>

            </div>

            <div className="opening-closing-detail-row">

              <span>Cash expenses</span>

              <span>
                − {formatCurrency(cashExpenses)}
              </span>

            </div>

            <div className="opening-closing-detail-row">

              <span>Expected closing cash</span>

              <span>
                {formatCurrency(expectedClosingCash)}
              </span>

            </div>

          </div>

          {/* Closing Cash Form */}
          <div className="opening-closing-form-grid">

            <div className="opening-closing-field">

              <label htmlFor="actualCash">
                Actual cash counted
              </label>

              <input
                type="number"
                id="actualCash"
                min={0}
                step="0.01"
              />

            </div>

            <div className="opening-closing-field">

              <label htmlFor="cashDifference">
                Shortage or excess
              </label>

              <input
                type="text"
                id="cashDifference"
                value="–"
                readOnly
              />

            </div>

            <div className="opening-closing-field">

              <label htmlFor="closingRemarks">
                Remarks (optional)
              </label>

              <input
                type="text"
                id="closingRemarks"
              />

            </div>

          </div>

          {/* Confirm Closing Button */}
          <div className="opening-closing-actions">

            <button
              type="button"
              className="opening-closing-primary-btn"
            >
              Confirm closing
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default OpeningClosing;
