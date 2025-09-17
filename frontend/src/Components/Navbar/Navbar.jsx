import "./Navbar.css";
import logo from "../Assets/sullogo.png";
import cart_icon from "../Assets/grocery-store (1).png";
import { useContext, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import menu_icon from "../Assets/menu.png";
const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const { gettotalCartItems } = useContext(ShopContext);
  // responsev
  const menuRef = useRef();
  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle("nav-menu-visible");
    e.target.classList.toggle("open");
  };
  return (
    <>
      <div className="navbar">
        <div className="nav-logo">
          <img src={logo} alt=""></img>
          <p>sul store</p>
        </div>
        <img
          onClick={dropdown_toggle}
          className="nav-dropdown"
          src={menu_icon}
          alt=""
        />

        <ul ref={menuRef} className="nav-menu">
          <li
            onClick={() => {
              setMenu("shop");
            }}
          >
            {" "}
            <Link style={{ textDecoration: "none", color: "white" }} to="/">
              shop
            </Link>
            {menu === "shop" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("men");
            }}
          >
            <Link style={{ textDecoration: "none", color: "white" }} to="/men">
              men
            </Link>
            {menu === "men" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("women");
            }}
          >
            <Link
              style={{ textDecoration: "none", color: "white" }}
              to="/women"
            >
              women
            </Link>
            {menu === "women" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("kids");
            }}
          >
            <Link style={{ textDecoration: "none", color: "white" }} to="/kids">
              kids
            </Link>
            {menu === "kids" ? <hr /> : <></>}
          </li>
        </ul>
        <div className="nav-login-cart">
          {/*/* ربط مع الباك */}
          {localStorage.getItem("auth-token") ? (
            <button
              onClick={() => {
                localStorage.removeItem("auth-token");
                window.location.replace("/");
              }}
            >
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button>login</button>
            </Link>
          )}

          <Link to="/cart">
            {" "}
            <img src={cart_icon}></img>
          </Link>
          <div className="nav-cart-count">{gettotalCartItems()}</div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
