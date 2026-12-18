import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await API.post("/cart/add", { productId: id, quantity });
      setCartMessage("Added to cart!");
      setTimeout(() => setCartMessage(""), 2500);
    } catch (err) {
      setCartMessage("Failed to add to cart");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (error) {
    return <p className="p-8 text-center text-rose-400">{error}</p>;
  }
  if (!product) return null;

  const specsObject = product.specs || {};

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/products" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-cyan-400 mb-6">
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8">
        <div className="bg-slate-950 border border-slate-800 h-80 md:h-96 rounded-xl flex items-center justify-center p-6">
          {product.image ? (
            <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
          ) : (
            <span className="text-slate-600 text-sm">No Image Available</span>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              {product.category}
            </span>
            <span
              className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${
                product.stock > 0
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                  : "bg-rose-500/10 text-rose-300 border-rose-500/20"
              }`}
            >
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white">{product.name}</h1>
          <p className="text-slate-400 text-sm mt-1">by {product.brand}</p>

          <p className="text-3xl font-extrabold text-cyan-400 mt-5">
            ₹{product.price.toLocaleString()}
          </p>

          {product.description && (
            <p className="text-slate-300 text-sm mt-4 leading-relaxed">{product.description}</p>
          )}

          {/* Specs table */}
          {Object.keys(specsObject).length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Specifications
              </h3>
              <div className="rounded-xl border border-slate-800 overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(specsObject).map(([key, value]) => (
                      <tr key={key} className="border-b border-slate-800/80 last:border-none odd:bg-slate-950/40">
                        <td className="py-2.5 px-3 text-slate-400 capitalize">{key}</td>
                        <td className="py-2.5 px-3 font-medium text-slate-100 text-right">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Add to cart */}
          <div className="flex items-center gap-3 mt-8">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="border rounded-lg px-3 py-2.5 w-20 text-center text-sm"
            />
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2.5 rounded-lg disabled:opacity-40 transition-colors"
            >
              Add to Cart
            </button>
          </div>
          {cartMessage && (
            <p className="text-emerald-400 text-sm font-medium mt-3">{cartMessage}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
