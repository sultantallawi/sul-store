import React from "react";
import "./Footer.css";
import footer_logo from "../Assets/sullogo.png";
import ins_logo from "../Assets/instagram.png";
import wa_logo from "../Assets/whatsapp.png";
import linkedin_logo from "../Assets/message.png";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-logo">
        <img src={footer_logo} />
        <p>sul store</p>
      </div>
      <ul className="footer-links">
        <li>company</li>
        <li>Products</li>
        <li>offices</li>
        <li>about</li>
        <li>contact</li>
      </ul>
      <div className="footer-social-icons">
        <div className="footer-icons-container">
          <Link to={"https://www.instagram.com/_s.ft "}>
            <img src={ins_logo} />
          </Link>
        </div>
        <div className="footer-icons-container">
          <Link to={"https://wa.me/905461557000"}>
            <img src={wa_logo} />
          </Link>
        </div>
        <div className="footer-icons-container">
          <Link to={"https://www.linkedin.com/in/sultan-tallawi/"}>
            <img src={linkedin_logo} />
          </Link>
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>copyright@2025-All Right Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
