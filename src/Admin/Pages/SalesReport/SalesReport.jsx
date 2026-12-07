
import React from 'react';
import './SalesReport.css';

const SalesReport = () => {

  const staffMembers = [
    'Admin',
    'Anu',
    'Rahul',
  ];

  const categories = [
    'Mobile Phone',
    'Accessories',
    'Recharge',
    'Mobile Service',
  ];

  const salesReports = [
    {
      id: 1,
      date: '2026-12-04',
      staff: 'Anu',
      product: 'USB Cable',
      category: 'Accessories',
      quantity: 2,
      price: '₹250',
      totalAmount: '₹500',
      paidAmount: '₹500',
      status: 'Paid',
    },
    {
      id: 2,
      date: '2026-12-04',
      staff: 'Anu',
      product: 'Silicone Case',
      category: 'Accessories',
      quantity: 1,
      price: '₹150',
      totalAmount: '₹150',
      paidAmount: '₹150',
      status: 'Paid',
    },
    {
      id: 3,
      date: '2026-12-04',
      staff: 'Rahul',
      product: 'Vivo Y28',
      category: 'Mobile Phone',
      quantity: 1,
      price: '₹13,499',
      totalAmount: '₹13,499',
      paidAmount: '₹10,000',
      status: 'Partial',
    },
    {
      id: 4,
      date: '2026-12-04',
      staff: 'Anu',
      product: 'Tempered Glass',
      category: 'Accessories',
      quantity: 3,
      price: '₹99',
      totalAmount: '₹297',
      paidAmount: '₹297',
      status: 'Paid',
    },
  ];

  // Current local date
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="sales-report-page">

      {/* Page Header */}
      <div className="sales-report-header">

        <h1>Sales report</h1>

        <p>
          Filter reports by date, staff and category.
        </p>

      </div>

      {/* Sales Report Container */}
      <div className="sales-report-container">

        {/* Date Filters */}
        <div className="sales-report-date-filters">

          <div className="sales-report-field sales-report-date-field">

            <label htmlFor="reportFromDate">
              From date
            </label>

            <input
              type="date"
              id="reportFromDate"
              defaultValue={localDate}
            />

          </div>

          <div className="sales-report-field sales-report-date-field">

            <label htmlFor="reportToDate">
              To date
            </label>

            <input
              type="date"
              id="reportToDate"
              defaultValue={localDate}
            />

          </div>

          {/* Quick Date Filters */}
          <div className="sales-report-quick-filters">

            <button
              type="button"
              className="sales-report-filter-btn"
            >
              Last 7 days
            </button>

            <button
              type="button"
              className="sales-report-filter-btn"
            >
              This month
            </button>

            <button
              type="button"
              className="sales-report-filter-btn"
            >
              Today
            </button>

          </div>

        </div>

        {/* Staff and Category Filters */}
        <div className="sales-report-other-filters">

          <div className="sales-report-field">

            <label htmlFor="reportStaff">
              Staff filter
            </label>

            <select id="reportStaff">

              <option value="">All</option>

              {staffMembers.map((staff) => (
                <option key={staff} value={staff}>
                  {staff}
                </option>
              ))}

            </select>

          </div>

          <div className="sales-report-field">

            <label htmlFor="reportCategory">
              Category filter
            </label>

            <select id="reportCategory">

              <option value="">All</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}

            </select>

          </div>

        </div>

        {/* Sales Report Table */}
        <div className="sales-report-table-wrapper">

          <table className="sales-report-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Staff</th>
                <th>Product</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Product price</th>
                <th>Total amount</th>
                <th>Paid amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {salesReports.map((report) => (
                <tr key={report.id}>

                  <td>{report.date}</td>

                  <td>{report.staff}</td>

                  <td>{report.product}</td>

                  <td>{report.category}</td>

                  <td>{report.quantity}</td>

                  <td>{report.price}</td>

                  <td>{report.totalAmount}</td>

                  <td>{report.paidAmount}</td>

                  <td>
                    <span
                      className={`sales-report-status ${
                        report.status === 'Paid'
                          ? 'sales-report-status-paid'
                          : 'sales-report-status-partial'
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

            {/* Total Summary */}
            <tfoot>

              <tr>

                <td colSpan={4}></td>

                <td>7</td>

                <td></td>

                <td>₹14,446</td>

                <td>₹10,947</td>

                <td></td>

              </tr>

            </tfoot>

          </table>

        </div>

      </div>

    </div>
  );
};

export default SalesReport;
