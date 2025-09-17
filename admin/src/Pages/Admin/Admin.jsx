import React from "react";
import "./Admin.css";
import Saidbar from "../../Components/Saidbar/Sidebar";
import { Routes, Route } from "react-router-dom";
import Addproduct from "../../Components/Addproduct/Addproduct";
import Listproduct from "../../Components/Listproduct/Listproduct";
const Admin = () => {
  return (
    <div className="admin">
      <Saidbar />
      <Routes>
        <Route path="/addproduct" element={<Addproduct />} />
        <Route path="/listproduct" element={<Listproduct />} />
      </Routes>
    </div>
  );
};

export default Admin;
