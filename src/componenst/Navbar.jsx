import React from "react";
import "./Navbar.css";
import portfolioInfo from "../data/portfolioInfo";
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="nav-left">
        <h2>
          <span className="bracket">{"< "}</span>
          {portfolioInfo.name}
          <span className="bracket">{" />"}</span>
        </h2>
      </div>
      <div className="nav-right">
        <a href="http://">Home</a>
        <a href="http://">About</a>
        <a href="http://">Projects</a>
        <a href="http://">Contact</a>
      </div>
    </div>
  );
};

export default Navbar;
