import React from "react";
import "./Navbar.css";
import navlogo from "../assets/sullogo.png";
import navprofil from "../assets/account.png";
const Navbar = () => {
  return (
    <div className="navbar">
      <img className="nav-logo" src={navlogo} alt="" />
      <img className="nav-profil" src={navprofil} alt="" />
    </div>
  );
};

export default Navbar;
