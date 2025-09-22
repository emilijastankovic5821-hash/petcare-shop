import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
  const { cart, removeFromCart } = useContext(AuthContext);

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 && <p>Cart is empty</p>}
      <div className="grid gap-4">
        {cart.map((p, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between border p-2 rounded"
          >
            <span>
              {p.name} - ${p.price}
            </span>
            <button
              className="bg-red-500 text-white px-2 py-1 rounded"
              onClick={() => removeFromCart(p.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <p className="mt-4 font-bold">Total: ${total}</p>
    </div>
  );
};

export default Cart;