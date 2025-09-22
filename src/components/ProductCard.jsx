import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export const ProductCard = ({ product }) => {
  const { addToCart } = useContext(AuthContext);

  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-2"
      />
      <h3 className="font-bold text-lg">{product.name}</h3>
      <p className="text-green-600 font-semibold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-blue-500 text-white px-3 py-1 mt-3 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};