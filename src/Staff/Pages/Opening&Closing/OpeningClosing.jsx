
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
    <div className="staff-oc-page">

      {/* Page Header */}
      <div className="staff-oc-header">

        <h1>Opening and closing balance</h1>

        <p>
          Record the cash in hand at the start and the end
          of the day. The last closing cash is carried
          forward as the suggested opening cash.
        </p>

      </div>

      {/* Opening Cash Section */}
      <div className="staff-oc-card">

        <h2>1. Opening cash · {localDate}</h2>

        <div className="staff-oc-detail-row">

          <span>Last closing cash</span>

          <span>
            {formatCurrency(lastClosingCash)}
          </span>

        </div>

        {!isOpeningSaved ? (

          /* Opening Cash Input */
          <div className="staff-oc-input-row">

            <div className="staff-oc-field">

              <label htmlFor="staffOpeningCash">
                Opening cash (yesterday’s closing was{' '}
                {formatCurrency(lastClosingCash)})
              </label>

              <input
                type="number"
                id="staffOpeningCash"
                value={openingCash}
                min={0}
                step="0.01"
                onChange={(e) => setOpeningCash(e.target.value)}
              />

            </div>

            <button
              type="button"
              className="staff-oc-primary-btn staff-oc-save-btn"
              onClick={() => setIsOpeningSaved(true)}
              disabled={
                openingCash.trim() === '' ||
                Number(openingCash) < 0 ||
                !Number.isFinite(Number(openingCash))
              }
            >
              Save opening
            </button>

          </div>

        ) : (

          /* Saved Opening Cash */
          <div className="staff-oc-saved">

            <div className="staff-oc-detail-row">

              <span>Opening cash</span>

              <span>
                {formatCurrency(openingCash)}
              </span>

            </div>

            <p className="staff-oc-entered">
              Entered by Anu
            </p>

          </div>

        )}

      </div>

      {/* Closing Cash Section */}
      {isOpeningSaved && (
        <div className="staff-oc-card">

          <h2>2. Closing cash</h2>

          {/* Closing Cash Details */}
          <div className="staff-oc-details">

            <div className="staff-oc-detail-row">

              <span>Opening cash</span>

              <span>
                {formatCurrency(openingCash)}
              </span>

            </div>

            <div className="staff-oc-detail-row">

              <span>Cash receipts</span>

              <span>
                {formatCurrency(cashReceipts)}
              </span>

            </div>

            <div className="staff-oc-detail-row">

              <span>Cash expenses</span>

              <span>
                − {formatCurrency(cashExpenses)}
              </span>

            </div>

            <div className="staff-oc-detail-row">

              <span>Expected closing cash</span>

              <span>
                {formatCurrency(expectedClosingCash)}
              </span>

            </div>

          </div>

          {/* Closing Cash Form */}
          <div className="staff-oc-form-grid">

            {/* Actual Cash */}
            <div className="staff-oc-field">

              <label htmlFor="staffActualCash">
                Actual cash counted
              </label>

              <input
                type="number"
                id="staffActualCash"
                min={0}
                step="0.01"
              />

            </div>

            {/* Shortage or Excess */}
            <div className="staff-oc-field">

              <label htmlFor="staffCashDifference">
                Shortage or excess
              </label>

              <input
                type="text"
                id="staffCashDifference"
                value="–"
                readOnly
              />

            </div>

            {/* Remarks */}
            <div className="staff-oc-field">

              <label htmlFor="staffClosingRemarks">
                Remarks (optional)
              </label>

              <input
                type="text"
                id="staffClosingRemarks"
              />

            </div>

          </div>

          {/* Confirm Closing Button */}
          <div className="staff-oc-actions">

            <button
              type="button"
              className="staff-oc-primary-btn"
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
