import React from "react";
import "../Css/Header.css";

function Header({ onAddClick }) {
  return (
    <header className="header">
      <div>
        <h1>Equipment Dashboard</h1>
        <h3>Manage and track your equipment.</h3>
      </div>

      <button className="add-btn" onClick={onAddClick}>
        + Add Equipment
      </button>
    </header>
  );
}

export default Header;