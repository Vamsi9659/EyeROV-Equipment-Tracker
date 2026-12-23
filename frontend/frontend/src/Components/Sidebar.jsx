
import React from "react";
import "../Css/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">E</div>

        <div className="brand-info">
          <h2>EyeROV</h2>
          <span>Equipment Tracker</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">MAIN MENU</p>

        <nav>
          <a href="#dashboard" className="menu-item active">
            <span className="menu-icon">▦</span>
            Dashboard
          </a>

          <a href="#equipment" className="menu-item">
            <span className="menu-icon">▣</span>
            Equipment
          </a>
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="footer-icon">ER</div>

        <div>
          <h4>EyeROV Tracker</h4>
          <span>Equipment Management</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
