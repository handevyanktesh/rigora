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
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setError("Failed to move item to cart");
    }
  };

  if (loading) return <p className="p-8 text-center">Loading wishlist...</p>;
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Wishlist</h1>
      {message && <p className="text-green-600 mb-4">{message}</p>}

      {items.length === 0 ? (
        <p className="text-gray-500">
          Your wishlist is empty. <Link to="/products" className="text-blue-600">Browse products</Link>
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((product) => (
            <div key={product._id} className="flex items-center justify-between border rounded p-4">
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-gray-500 text-sm">₹{product.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => moveToCart(product._id)}
                  className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                >
                  Move to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className="text-red-600 hover:underline"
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