import React from "react";

const Card = ({ product }) => {
  return (
    <div className="border p-3 rounded shadow">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-40 w-full object-cover"
      />
      <h3 className="font-bold mt-2">{product.title}</h3>
      <p className="text-sm text-gray-500">${product.price}</p>
    </div>
  );
};

export default Card;
