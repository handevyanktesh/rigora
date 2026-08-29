import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

const USE_CASES = ["Gaming", "Video Editing", "Programming", "General Use", "3D Rendering"];

const AiBuilder = () => {
  const [budget, setBudget] = useState("");
  const [useCase, setUseCase] = useState(USE_CASES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const [buildName, setBuildName] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setSaveMessage("");

    if (!budget || Number(budget) <= 0) {
      setError("Please enter a valid budget");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/ai/build-suggestion", {
        budget: Number(budget),
        useCase,
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate build suggestion");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBuild = async () => {
    if (!buildName.trim()) {
      setError("Please enter a name for this build");
      return;
    }
    try {
      setSaving(true);
      setError("");
      await API.post("/builds", {
        name: buildName,
        components: result.picks,
      });
      setSaveMessage("Build saved! View it in Your Saved Builds.");
      setBuildName("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save build");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">AI PC Builder</h1>
      <p className="text-gray-500 mb-6">
        Tell us your budget and use case — we'll suggest a build from real, in-stock products and verify compatibility for you.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end mb-8">
        <div>
          <label className="block text-sm font-medium mb-1">Budget (₹)</label>
          <input
            type="number"
            min="1"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. 60000"
            className="border p-2 rounded w-40"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Use Case</label>
          <select
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            className="border p-2 rounded"
          >
            {USE_CASES.map((uc) => (
              <option key={uc} value={uc}>{uc}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Generate Build"}
        </button>
      </form>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {loading && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">🤖 AI is analyzing your catalog and assembling a build...</p>
          <p className="text-sm mt-1">This can take up to 10-15 seconds.</p>
        </div>
      )}

      {result && !loading && (
        <div>
          {/* Compatibility summary banner */}
          <div
            className={`p-4 rounded mb-6 ${
              result.overallCompatible
                ? "bg-green-50 border border-green-300"
                : "bg-yellow-50 border border-yellow-300"
            }`}
          >
            <h3 className="font-semibold mb-2">
              {result.overallCompatible ? "✅ All checks passed" : "⚠️ Some issues found"}
            </h3>
            <ul className="text-sm space-y-1">
              {result.compatibilityResults.map((r, i) => (
                <li key={i} className={r.compatible ? "text-green-700" : "text-red-700"}>
                  {r.check}: {r.reason}
                </li>
              ))}
            </ul>
          </div>

          {/* Save build section */}
          <div className="border rounded p-4 mb-6 flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Name this build (e.g. My AI Gaming PC)"
              value={buildName}
              onChange={(e) => setBuildName(e.target.value)}
              className="border p-2 rounded flex-1 min-w-[200px]"
            />
            <button
              onClick={handleSaveBuild}
              disabled={saving}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save This Build"}
            </button>
          </div>
          {saveMessage && (
            <p className="text-green-600 mb-4">
              {saveMessage} <Link to="/builds" className="underline">Go there</Link>
            </p>
          )}

          {/* Recommended products */}
          <h3 className="font-semibold mb-3">Recommended Build</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {result.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AiBuilder;