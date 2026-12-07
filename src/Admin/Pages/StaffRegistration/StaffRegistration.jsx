
import React, { useState } from 'react';
import './StaffRegistration.css';
import { Link } from 'react-router-dom';

const StaffRegistration = () => {

  const [showForm, setShowForm] = useState(false);

  const staffMembers = [
    {
      id: 'ST-001',
      name: 'Anu',
      mobile: '98470 11111',
      username: 'anu',
      status: 'Active',
    },
    {
      id: 'ST-002',
      name: 'Rahul',
      mobile: '98470 22222',
      username: 'rahul',
      status: 'Active',
    },
  ];

  const incentiveHistory = [
    {
      id: 1,
      staff: 'Rahul',
      date: '2026-12-03',
      amount: '₹150',
      remarks: 'Target achievement',
    },
    {
      id: 2,
      staff: 'Anu',
      date: '2026-12-02',
      amount: '₹300',
      remarks: 'Monthly sales bonus',
    },
  ];

  return (
    <div className="staff-registration-page">

      {/* Page Header */}
      <div className="staff-registration-header">

        <div className="staff-registration-heading">

          <h1>Staff registration</h1>

          <p>
            Register staff and manage their incentives
            from the staff list.
          </p>

        </div>

        <button
          type="button"
          className="staff-registration-primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
        >
          {showForm ? 'Cancel' : '+ Add staff member'}
        </button>

      </div>

      {/* Add Staff Member Form */}
      {showForm && (
        <div className="staff-registration-form-container">

          <h2>Add staff member</h2>

          <div className="staff-registration-form-grid">

            <div className="staff-registration-field">

              <label htmlFor="staffFullName">
                Full name
              </label>

              <input
                type="text"
                id="staffFullName"
              />

            </div>

            <div className="staff-registration-field">

              <label htmlFor="staffMobile">
                Mobile
              </label>

              <input
                type="tel"
                id="staffMobile"
              />

            </div>

            <div className="staff-registration-field">

              <label htmlFor="staffUsername">
                Username
              </label>

              <input
                type="text"
                id="staffUsername"
              />

            </div>

            <button
              type="button"
              className="staff-registration-primary-btn staff-registration-save-btn"
            >
              Save staff
            </button>

          </div>

        </div>
      )}

      {/* Staff List */}
      <div className="staff-registration-card">

        <h2>Staff list</h2>

        <div className="staff-registration-table-wrapper">

          <table className="staff-registration-table staff-list-table">

            <thead>
              <tr>
                <th>Staff ID</th>
                <th>Full name</th>
                <th>Mobile</th>
                <th>Username</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {staffMembers.map((staff) => (
                <tr key={staff.id}>

                  <td>{staff.id}</td>

                  <td>{staff.name}</td>

                  <td>{staff.mobile}</td>

                  <td>{staff.username}</td>

                  <td>
                    <span className="staff-registration-status">
                      {staff.status}
                    </span>
                  </td>

                  <td>

                    <div className="staff-registration-table-actions">

                      <Link to={'/admin/incentive'}>
                        <button
                          type="button"
                          className="staff-registration-incentive-btn"
                        >
                          Add incentive
                        </button>
                      </Link>

                      <button
                        type="button"
                        className="staff-registration-deactivate-btn"
                      >
                        Deactivate
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Incentive History */}
      <div className="staff-registration-card">

        <h2>Incentive history</h2>

        <div className="staff-registration-table-wrapper">

          <table className="staff-registration-table staff-incentive-table">

            <thead>
              <tr>
                <th>Staff</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Remarks</th>
              </tr>
            </thead>

            <tbody>

              {incentiveHistory.map((incentive) => (
                <tr key={incentive.id}>

                  <td>{incentive.staff}</td>

                  <td>{incentive.date}</td>

                  <td>{incentive.amount}</td>

                  <td>{incentive.remarks}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default StaffRegistration;
