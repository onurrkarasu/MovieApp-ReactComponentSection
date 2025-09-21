import React from "react";

const Header = () => {
  const headerStyles = { color: "red" };
  return (
    <div id="header">
      <nav
        className="navbar navbar-expand-lg bg-dark border-bottom border-body"
        data-bs-theme="dark"
      >
        <div className="container">
          <a href="" id="" className="navbar-brand">
            Movie App
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Header;
