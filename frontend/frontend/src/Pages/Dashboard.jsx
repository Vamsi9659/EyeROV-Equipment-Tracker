import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import EquipmentTable from "../Components/EquipmentTable";
import EquipmentForm from "../Components/EquipmentForm";

import {
  addEquipment,
  getEquipment,
  updateEquipment,
  deleteEquipment,
} from "../services/api";

import connectEquipmentWebSocket from "../services/websocket";
import "../App.css";

function Dashboard() {
  const [showForm, setShowForm] = useState(false);
  const [equipment, setEquipment] = useState([]);
  const [editingEquipment, setEditingEquipment] = useState(null);

  
  const fetchEquipment = async () => {
    try {
      const data = await getEquipment();
      setEquipment(data);
    } catch (error) {
      console.error("Error fetching equipment:", error);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);


  useEffect(() => {
    const socket = connectEquipmentWebSocket(() => {
      fetchEquipment();
    });

    return () => socket.close();
  }, []);


  const handleAddEquipment = async (equipmentData) => {
    try {
      await addEquipment(equipmentData);
      alert("Equipment added successfully!");
      setShowForm(false);
      await fetchEquipment();
    } catch (error) {
      console.error("Add Equipment Error:", error);
      alert("Failed to add equipment");
    }
  };

  const handleEditEquipment = (item) => {
    setEditingEquipment(item);
    setShowForm(true);
  };


  const handleUpdateEquipment = async (equipmentData) => {
    try {
      await updateEquipment(editingEquipment.id, equipmentData);

      alert("Equipment updated successfully!");

      setShowForm(false);
      setEditingEquipment(null);

      await fetchEquipment();

    } catch (error) {
      console.error("Update Equipment Error:", error);
      alert("Failed to update equipment");
    }
  };


  const handleDeleteEquipment = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this equipment?"
    );

    if (!confirmDelete) return;

    try {
      await deleteEquipment(id);

      alert("Equipment deleted successfully!");

      await fetchEquipment();

    } catch (error) {
      console.error("Delete Equipment Error:", error);
      alert("Failed to delete equipment");
    }
  };

  return (
    <div className="app">

      <Sidebar />

      <div className="main-content">

        <Header onAddClick={() => {
          setEditingEquipment(null);
          setShowForm(true);
        }} />

        <div className="dashboard-content">

          {showForm && (
            <EquipmentForm
              onClose={() => {
                setShowForm(false);
                setEditingEquipment(null);
              }}
              onSubmit={
                editingEquipment
                  ? handleUpdateEquipment
                  : handleAddEquipment
              }
              initialData={editingEquipment}
            />
          )}

          <EquipmentTable
            equipment={equipment}
            onEdit={handleEditEquipment}
            onDelete={handleDeleteEquipment}
          />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;