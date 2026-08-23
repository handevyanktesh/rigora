import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
  const { id } = useParams(); // undefined on /builds/new, a real ID on /builds/:id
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

  // Fetch product options for all 8 categories, and existing build data if editing
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);

        // Fetch all category options in parallel
        const optionsPromises = CATEGORIES.map((c) =>
          API.get(`/products?category=${c.category}&limit=50`)
        );
        const optionsResponses = await Promise.all(optionsPromises);

        const options = {};
        CATEGORIES.forEach((c, i) => {
          options[c.key] = optionsResponses[i].data.products;
        });
        setOptionsByCategory(options);

        // If editing, fetch the existing build and pre-fill
        if (isEditMode) {
          const buildRes = await API.get(`/builds/${id}`);
          setName(buildRes.data.name);

          // Convert populated component objects back into just their IDs for the form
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
    setCompatibilityResults(null); // invalidate old results when selection changes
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

  if (loading) return <p className="p-8 text-center">Loading builder...</p>;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        {isEditMode ? "Edit Build" : "New Build"}
      </h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <input
        type="text"
        placeholder="Build name (e.g. My Gaming PC)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded w-full mb-6"
      />

      <div className="flex flex-col gap-4">
        {CATEGORIES.map((c) => (
          <div key={c.key}>
            <label className="block text-sm font-medium mb-1">{c.label}</label>
            <select
              value={components[c.key] || ""}
              onChange={(e) => handleSelectChange(c.key, e.target.value)}
              className="border p-2 rounded w-full"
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

      <div className="flex gap-3 mt-6">
        <button
          onClick={checkCompatibility}
          disabled={checkingCompat}
          className="border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50"
        >
          {checkingCompat ? "Checking..." : "Check Compatibility"}
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {saving ? "Saving..." : "Save Build"}
        </button>
      </div>

      {compatibilityResults && (
        <div className="mt-6 border rounded p-4">
          <h3 className="font-semibold mb-2">Compatibility Results</h3>
          {compatibilityResults.compatible !== undefined ? (
            <p className={compatibilityResults.compatible ? "text-green-600" : "text-red-600"}>
              {compatibilityResults.reason}
            </p>
          ) : (
            <p className="text-gray-500">Select exactly the pairs your Compatibility Service supports.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default BuildEditor;