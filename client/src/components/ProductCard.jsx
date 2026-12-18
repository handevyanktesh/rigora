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
      className="group bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/10 flex flex-col relative"
    >
      <button
        onClick={toggleWishlist}
        disabled={loading}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm border transition-colors ${
          isWishlisted
            ? "bg-rose-500/20 border-rose-500/40 text-rose-400"
            : "bg-slate-950/70 border-slate-700/70 text-slate-400 hover:text-rose-400 hover:border-rose-500/40"
        }`}
      >
        <svg
          className="w-4 h-4"
          fill={isWishlisted ? "currentColor" : "none"}
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </button>

      <div className="bg-slate-950/80 border border-slate-800/80 h-44 rounded-lg mb-3.5 flex items-center justify-center overflow-hidden p-3">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center text-slate-600 text-xs gap-1.5">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            <span>No Image</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          {product.category}
        </span>
        {typeof product.stock === "number" && (
          <span
            className={`text-[11px] font-medium ${
              product.stock > 0 ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        )}
      </div>

      <h3 className="font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-2">
        {product.name}
      </h3>
      <p className="text-slate-400 text-xs mt-1">{product.brand}</p>

      <div className="mt-auto pt-3 flex items-baseline justify-between">
        <p className="text-lg font-bold text-white">
          ₹{product.price.toLocaleString()}
        </p>
        <span className="text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
          View specs →
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
