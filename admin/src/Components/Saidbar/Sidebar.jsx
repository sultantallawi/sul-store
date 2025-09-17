import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import add_product_icon from "../assets/ecommerce.png";
import product_list_icon from "../assets/features.png";
const Saidbar = () => {
  return (
    <div className="sidebar">
      <Link to={"./addproduct"} style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={add_product_icon} alt="" />
          <p>Add product</p>
        </div>
      </Link>
      <Link to={"./listproduct"} style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={product_list_icon} alt="" />
          <p>product list</p>
        </div>
      </Link>
    </div>
  );
};

export default Saidbar;
