import React from "react";

const Table = ({ columns, data, onEdit, onDelete }) => {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
      <thead style={{ backgroundColor: "#eee" }}>
        <tr>
          {columns.map(col => (
            <th key={col.key} style={{ border: "1px solid #ccc", padding: "8px" }}>
              {col.header}
            </th>
          ))}
          {(onEdit || onDelete) && <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {Array.isArray(data) && data.length > 0 ? (
          data.map((row, idx) => (
            <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#fafafa" : "#fff" }}>
              {columns.map(col => (
                <td key={col.key} style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {row[col.key] || ""}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {onEdit && <button onClick={() => onEdit(row)} className="bg-yellow-400 px-1 py-0.5 mr-1">Edit</button>}
                  {onDelete && <button onClick={() => onDelete(row.id)} className="bg-red-500 text-white px-1 py-0.5">Delete</button>}
                </td>
              )}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length + 1} style={{ textAlign: "center", padding: "10px" }}>
              No records found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default Table;
