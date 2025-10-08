import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <span className="brand">CollaboWrite</span>

      <div className="flex items-center space-x-4">
        <button
          style={{ backgroundColor: "var(--brand-orange)", color: "white" }}
        >
          New Doc
        </button>
        <button
          style={{ backgroundColor: "transparent", border: "1px solid #ccc" }}
        >
          Share
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
