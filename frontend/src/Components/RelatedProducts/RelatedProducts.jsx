import React from "react";
import "./RelatedProducts.css";

import popular from "../Assets/popular";
import Item from "../Item/Item";
const RelatedProducts = () => {
  return (
    <div className="relatedproduts">
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproducts-item">
        {popular.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default RelatedProducts;
