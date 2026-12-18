import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await API.get("/cart");
      setCartItems(res.data);
    } catch (err) {
      setError("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      const res = await API.put("/cart/update", { productId, quantity });
      setCartItems(res.data);
    } catch (err) {
      setError("Failed to update quantity");
    }
  };

  const removeItem = async (productId) => {
    try {
      const res = await API.delete(`/cart/remove/${productId}`);
      setCartItems(res.data);
    } catch (err) {
      setError("Failed to remove item");
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (error) return <p className="p-8 text-center text-rose-400">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-white mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center">
          <p className="text-slate-400">Your cart is empty.</p>
          <Link
            to="/products"
            className="inline-block mt-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 flex flex-col gap-3">
            {cartItems.map((item) => (
              <div
                key={item.product._id}
                className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 rounded-xl p-4"
              >
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/products/${item.product._id}`}
                    className="font-semibold text-white hover:text-cyan-300 transition-colors"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-slate-400 text-xs mt-1">
                    ₹{item.product.price.toLocaleString()} each
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product._id, Number(e.target.value))}
                    className="border rounded-lg px-2 py-1.5 w-16 text-center text-sm"
                  />
                  <span className="text-sm font-semibold text-slate-200 w-24 text-right">
                    ₹{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeItem(item.product._id)}
                    className="text-xs text-rose-400 hover:text-rose-300 px-2 py-1 rounded hover:bg-rose-500/10 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 h-fit">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Summary</h2>
            <div className="flex justify-between items-baseline mt-4 pt-4 border-t border-slate-800">
              <span className="text-slate-300">Total</span>
              <span className="text-2xl font-extrabold text-cyan-400">₹{total.toLocaleString()}</span>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              {cartItems.reduce((acc, i) => acc + i.quantity, 0)} item(s) in cart
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
