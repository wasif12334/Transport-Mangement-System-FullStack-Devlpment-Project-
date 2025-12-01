import React from "react";

export default function Table({ columns, data }) {
  return (
    <table style={{
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
      boxShadow: "0 2px 5px rgba(34, 32, 32, 0.66)"
    }}>
      <thead>
        <tr style={{ backgroundColor: "#1E90FF", color: "#fff"  }}>
          {columns.map(col => (
            <th key={col} style={{ padding: "10px", textAlign: "left" }}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#f4f6f8" : "#fff" }}>
            {columns.map(col => (
              <td key={col} style={{ padding: "10px" }}>{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
