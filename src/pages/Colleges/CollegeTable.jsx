import React from "react";

function CollegeTable({ colleges, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="college-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>City</th>
            <th>State</th>
            <th>Country</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {colleges.map((c) => (
            <tr key={c.collegeId}>
              <td>{c.collegeCode}</td>
              <td>{c.collegeName}</td>
              <td>{c.city}</td>
              <td>{c.state}</td>
              <td>{c.country}</td>
              <td>
                <button className="btn edit" onClick={() => onEdit(c)}>Edit</button>
                <button className="btn delete" onClick={() => onDelete(c.collegeId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CollegeTable;
