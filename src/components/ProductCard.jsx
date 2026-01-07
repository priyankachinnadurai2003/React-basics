import React from "react";
import PropTypes from "prop-types";

const ProductCard = ({ name, category, price }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        transition: "transform 0.2s",
        cursor: "pointer",
      }}
      
    >
      <h3>{name}</h3>
      <p style={{ fontStyle: "italic", color: "#555" }}>Category: {category}</p>
      <p style={{ fontWeight: "bold", color: "#222" }}>${price}</p>
    </div>
  );
};

// ✅ PropTypes for validation
ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default ProductCard;
