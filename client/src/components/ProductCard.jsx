import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (loading) return;
    setLoading(true);

    try {
      if (isWishlisted) {
        await API.delete(`/wishlist/remove/${product._id}`);
        setIsWishlisted(false);
      } else {
        await API.post("/wishlist/add", { productId: product._id });
        setIsWishlisted(true);
      }
    } catch (err) {
      console.error("Failed to update wishlist", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="border rounded-lg p-4 hover:shadow-md transition-shadow block relative"
    >
      <button
        onClick={toggleWishlist}
        disabled={loading}
        className="absolute top-3 right-3 text-xl z-10"
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      <div className="bg-gray-100 h-40 rounded mb-3 flex items-center justify-center text-gray-400">
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full object-contain" />
        ) : (
          "No Image"
        )}
      </div>
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-500 text-sm">{product.brand} • {product.category}</p>
      <p className="text-blue-600 font-bold mt-2">₹{product.price.toLocaleString()}</p>
    </Link>
  );
};

export default ProductCard;