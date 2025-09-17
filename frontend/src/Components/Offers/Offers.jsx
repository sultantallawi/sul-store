import React from "react";
import "./Offers.css";
import exclucive_img from "../Assets/discount.png";
const Offers = () => {
  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>offers for you</h1>
        <p>only on best sellers Product </p>
        <button>Check Now</button>
      </div>
      <div className="offers-right">
        <img src={exclucive_img}></img>
      </div>
    </div>
  );
};

export default Offers;
