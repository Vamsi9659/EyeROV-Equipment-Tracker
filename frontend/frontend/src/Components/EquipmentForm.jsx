
import React, { useState, useEffect } from "react";
import "../Css/EquipmentForm.css";

function EquipmentForm({ onClose, onSubmit, initialData }) {

  const [formData, setFormData] = useState({
    equipment_name: "",
    equipment_type: "",
    serial_number: "",
    status: "Available",
    description: ""
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        equipment_name: initialData.equipment_name || "",
        equipment_type: initialData.equipment_type || "",
        serial_number: initialData.serial_number || "",
        status: initialData.status || "Available",
        description: initialData.description || ""
      });
    } else {
      setFormData({
        equipment_name: "",
        equipment_type: "",
        serial_number: "",
        status: "Available",
        description: ""
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <div className="equipment-form">

      <h3>
        {initialData ? "Edit Equipment" : "Add Equipment"}
      </h3>

      <button type="button" onClick={onClose}>
        Close
      </button>

      <form onSubmit={handleSubmit}>

        <label>Equipment Name</label>
        <input
          type="text"
          name="equipment_name"
          value={formData.equipment_name}
          onChange={handleChange}
          placeholder="Enter equipment name"
          required
        />

        <label>Equipment Type</label>
        <input
          type="text"
          name="equipment_type"
          value={formData.equipment_type}
          onChange={handleChange}
          placeholder="Enter equipment type"
          required
        />

        <label>Serial Number</label>
        <input
          type="text"
          name="serial_number"
          value={formData.serial_number}
          onChange={handleChange}
          placeholder="Enter serial number"
          required
        />

        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Available">Available</option>
          <option value="In Use">In Use</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description"
        />

        <button type="submit">
          {initialData ? "Update Equipment" : "Add Equipment"}
        </button>

      </form>

    </div>
  );
}

export default EquipmentForm;
