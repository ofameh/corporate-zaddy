import React from 'react';

const SimpleTable = ({ tableData, className = "" }) => {
  if (!tableData || !tableData.trim()) {
    return null;
  }

  // Split the data into lines
  const lines = tableData.trim().split('\n');
  
  if (lines.length < 2) {
    return null; // Need at least headers and one data row
  }

  // First line is headers
  const headers = lines[0].split(',').map(h => h.trim());
  
  // Remaining lines are data rows
  const rows = lines.slice(1).map(line => 
    line.split(',').map(cell => cell.trim())
  );

  return (
    <div className={`overflow-x-auto my-6 ${className}`}>
      <table className="min-w-full border border-gray-300 bg-white shadow-sm rounded-lg">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-4 py-3 border-b border-gray-300 bg-gray-50 text-left text-sm font-medium text-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-3 border-b border-gray-200 text-sm text-gray-800"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SimpleTable;
