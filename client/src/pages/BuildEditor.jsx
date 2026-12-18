import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

const CATEGORIES = [
  { key: "cpu", label: "CPU", category: "CPU" },
  { key: "motherboard", label: "Motherboard", category: "Motherboard" },
  { key: "ram", label: "RAM", category: "RAM" },
  { key: "gpu", label: "GPU", category: "GPU" },
  { key: "psu", label: "PSU", category: "PSU" },
  { key: "storage", label: "Storage", category: "Storage" },
  { key: "case", label: "Case", category: "Case" },
  { key: "cooler", label: "Cooler", category: "Cooler" },
];

const BuildEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [name, setName] = useState("");
  const [components, setComponents] = useState({});
  const [optionsByCategory, setOptionsByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [compatibilityResults, setCompatibilityResults] = useState(null);
  const [checkingCompat, setCheckingCompat] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);

        const optionsPromises = CATEGORIES.map((c) =>
          API.get(`/products?category=${c.category}&limit=50`)
        );
        const optionsResponses = await Promise.all(optionsPromises);

        const options = {};
        CATEGORIES.forEach((c, i) => {
          options[c.key] = optionsResponses[i].data.products;
        });
        setOptionsByCategory(options);

        if (isEditMode) {
          const buildRes = await API.get(`/builds/${id}`);
          setName(buildRes.data.name);

          const prefilledComponents = {};
          Object.entries(buildRes.data.components || {}).forEach(([key, product]) => {
            if (product) prefilledComponents[key] = product._id;
          });
          setComponents(prefilledComponents);
        }
      } catch (err) {
        setError("Failed to load builder");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [id]);

  const handleSelectChange = (key, productId) => {
    setComponents((prev) => ({ ...prev, [key]: productId || undefined }));
    setCompatibilityResults(null);
  };

  const checkCompatibility = async () => {
    const productIds = Object.values(components).filter(Boolean);
    if (productIds.length < 2) {
      setError("Select at least 2 components to check compatibility");
      return;
    }
    try {
      setCheckingCompat(true);
      setError("");
      const res = await API.post("/compatibility/check", { productIds });
      setCompatibilityResults(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Compatibility check failed");
    } finally {
      setCheckingCompat(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      setError("Build name is required");
      return;
    }
    try {
      setSaving(true);
      setError("");
      if (isEditMode) {
        await API.put(`/builds/${id}`, { name, components });
      } else {
        await API.post("/builds", { name, components });
      }
      navigate("/builds");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save build");
    } finally {
      setSaving(false);
    }
  };

  const selectedCount = Object.values(components).filter(Boolean).length;
  const totalEstimatedPrice = CATEGORIES.reduce((sum, c) => {
    const selectedId = components[c.key];
    if (!selectedId) return sum;
    const match = (optionsByCategory[c.key] || []).find((p) => p._id === selectedId);
    return sum + (match ? match.price : 0);
  }, 0);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/builds" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-cyan-400 mb-6">
        ← Back to Saved Builds
      </Link>

      <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">
            {isEditMode ? "Edit Build" : "New Custom Build"}
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {selectedCount} / 8 slots filled
          </p>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl px-4 py-2.5 text-right">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Estimated Total</p>
          <p className="text-xl font-extrabold text-cyan-400">₹{totalEstimatedPrice.toLocaleString()}</p>
        </div>
      </div>

      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
          {error}
        </div>
      )}

      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Build Name
        </label>
        <input
          type="text"
          placeholder="e.g. 1440p Gaming Rig"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-lg px-3.5 py-2.5 w-full mb-6 text-sm"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((c) => (
            <div key={c.key}>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">{c.label}</label>
              <select
                value={components[c.key] || ""}
                onChange={(e) => handleSelectChange(c.key, e.target.value)}
                className="border rounded-lg px-3 py-2.5 w-full text-sm"
              >
                <option value="">-- Not selected --</option>
                {(optionsByCategory[c.key] || []).map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.name} — ₹{product.price.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-slate-800">
          <button
            onClick={checkCompatibility}
            disabled={checkingCompat}
            className="bg-slate-800 hover:bg-slate-700 border border-cyan-500/40 text-cyan-300 font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50"
          >
            {checkingCompat ? "Checking..." : "Check Compatibility"}
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Build"}
          </button>
        </div>
      </div>

      {compatibilityResults && (
        <div
          className={`mt-6 border rounded-xl p-5 ${
            compatibilityResults.compatible
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-300"
          }`}
        >
          <h3 className="font-semibold text-sm uppercase tracking-wider mb-1">
            Compatibility Check
          </h3>
          {compatibilityResults.compatible !== undefined ? (
            <p className="text-sm">{compatibilityResults.reason}</p>
          ) : (
            <p className="text-slate-400 text-sm">
              Select a supported pair/triplet (CPU+Motherboard, RAM+Motherboard, or CPU+GPU+PSU).
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default BuildEditor;
