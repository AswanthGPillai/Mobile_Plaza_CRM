
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Incentive.css';

const Incentive = () => {

  const location = useLocation();

  const staffMembers = [
    { id: 'ST-001', name: 'Anu' },
    { id: 'ST-002', name: 'Rahul' },
  ];

  // Selected staff from Staff Registration page
  const selectedStaff = location.state?.staffId || 'ST-001';

  // Current local date
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="incentive-page">

      {/* Page Header */}
      <div className="incentive-header">

        <h1>Add incentive</h1>

        <p>
          Record a bonus or incentive for a staff member.
        </p>

      </div>

      {/* Incentive Form */}
      <div className="incentive-form-container">

        {/* First Row */}
        <div className="incentive-form-grid">

          {/* Staff Name */}
          <div className="incentive-field">

            <label htmlFor="incentiveStaff">
              Staff name
            </label>

            <select
              id="incentiveStaff"
              defaultValue={selectedStaff}
              disabled
            >

              {staffMembers.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.name}
                </option>
              ))}

            </select>

          </div>

          {/* Date */}
          <div className="incentive-field">

            <label htmlFor="incentiveDate">
              Date
            </label>

            <input
              type="date"
              id="incentiveDate"
              defaultValue={localDate}
            />

          </div>

          {/* Amount */}
          <div className="incentive-field">

            <label htmlFor="incentiveAmount">
              Amount
            </label>

            <input
              type="number"
              id="incentiveAmount"
              placeholder="Enter amount"
              min={0}
              step="0.01"
            />

          </div>

        </div>

        {/* Remarks */}
        <div className="incentive-field incentive-remarks">

          <label htmlFor="incentiveRemarks">
            Remarks
          </label>

          <input
            type="text"
            id="incentiveRemarks"
            placeholder="e.g. Bonus / Target achievement"
          />

        </div>

        {/* Action Buttons */}
        <div className="incentive-actions">

          <button
            type="button"
            className="incentive-primary-btn"
          >
            Save incentive
          </button>

          <Link
            to="/admin/staff_registration"
            className="incentive-secondary-btn"
          >
            Cancel
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Incentive;
