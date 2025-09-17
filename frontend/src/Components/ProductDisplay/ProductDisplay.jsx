import React, { useContext } from "react";
import "./ProductDisplay.css";
import stars_icon from "../Assets/star.png";
import starsno_icon from "../Assets/star (1).png";
import { ShopContext } from "../../Context/ShopContext";
const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);
  return (
    <div className="productDisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
          <img className="productdisplay-main-img" src={product.image} alt="" />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
          <img src={stars_icon} alt="" />
          <img src={stars_icon} alt="" />
          <img src={stars_icon} alt="" />
          <img src={stars_icon} alt="" />
          <img src={starsno_icon} alt="" />
          <p>({product.rate})</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplat-right-price-old">
            ${product.old_price}
          </div>
          <div className="productdisplat-right-price-new">
            ${product.new_price}
          </div>
        </div>
        <div className="productdisplay-right-description">
          sddpakda;d;das;dkas dlalaskf;lsfkf;jsd sdkas;dks;dsadl; ;dasklasfld;jf
          fldjfdlfdfjds kdjjfdls
        </div>
        <div className="productdisplay-right-size">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button
          onClick={() => {
            addToCart(product.id);
          }}
        >
          ADD TO CART
        </button>
        <p className="productdisplay-right-category">
          <span>Category: </span> {product.category} , {product.name}
        </p>

        <p className="productdisplay-right-category">
          <span>Tags: </span> modren , Latest {product.category}
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;
