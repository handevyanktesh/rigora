import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await API.get("/wishlist");
      setItems(res.data);
    } catch (err) {
      setError("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (productId) => {
    try {
      const res = await API.delete(`/wishlist/remove/${productId}`);
      setItems(res.data);
    } catch (err) {
      setError("Failed to remove item");
    }
  };

  const moveToCart = async (productId) => {
    try {
      await API.post("/cart/add", { productId, quantity: 1 });
      const res = await API.delete(`/wishlist/remove/${productId}`);
      setItems(res.data);
      setMessage("Moved to cart!");
      setTimeout(() => setMessage(""), 2500);
    } catch (err) {
      setError("Failed to move item to cart");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (error) return <p className="p-8 text-center text-rose-400">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-white mb-6">Your Wishlist</h1>
      {message && (
        <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
          {message}
        </div>
      )}

      {items.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center">
          <p className="text-slate-400">Your wishlist is empty.</p>
          <Link
            to="/products"
            className="inline-block mt-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((product) => (
            <div
              key={product._id}
              className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 rounded-xl p-4"
            >
              <div>
                <Link
                  to={`/products/${product._id}`}
                  className="font-semibold text-white hover:text-cyan-300 transition-colors"
                >
                  {product.name}
                </Link>
                <p className="text-cyan-400 text-sm font-medium mt-0.5">
                  ₹{product.price.toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => moveToCart(product._id)}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors"
                >
                  Move to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className="text-xs text-rose-400 hover:text-rose-300 px-2 py-1.5 rounded hover:bg-rose-500/10 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
