import React, { useState } from 'react';
import './SortableTable.css';

const employeeData = [
  { name: 'Alice', department: 'Engineering', salary: 70000 },
  { name: 'Bob', department: 'Marketing', salary: 60000 },
  { name: 'Charlie', department: 'Design', salary: 65000 },
  { name: 'David', department: 'Engineering', salary: 72000 },
  { name: 'Eve', department: 'HR', salary: 55000 }
];

const SortableTable = () => {
  const [data, setData] = useState(employeeData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortTable = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <table className="sortable-table">
      <thead>
        <tr>
          <th onClick={() => sortTable('name')}>Name</th>
          <th onClick={() => sortTable('department')}>Department</th>
          <th onClick={() => sortTable('salary')}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((employee, index) => (
          <tr key={index}>
            <td>{employee.name}</td>
            <td>{employee.department}</td>
            <td>${employee.salary.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;
