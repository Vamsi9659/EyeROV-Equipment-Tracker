
import React from "react";
import "../Css/EquipmentTable.css";

function EquipmentTable({ equipment = [], onDelete, onEdit }) {
  return (
    <div className="equipment-table">

      <h3>Equipment List</h3>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Equipment Name</th>
            <th>Equipment Type</th>
            <th>Serial Number</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {equipment.length > 0 ? (
            equipment.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.equipment_name}</td>
                <td>{item.equipment_type}</td>
                <td>{item.serial_number}</td>
                <td>{item.status}</td>

                <td>
                  <button
                    onClick={() => onEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No equipment found</td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default EquipmentTable;
