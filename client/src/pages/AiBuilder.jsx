import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

const USE_CASES = ["Gaming", "Video Editing", "Programming", "General Use", "3D Rendering"];
const BUDGET_PRESETS = [50000, 80000, 120000, 180000];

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

  const totalSuggestedPrice = result?.products
    ? result.products.reduce((sum, p) => sum + (p.price || 0), 0)
    : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
          Powered by Gemini + Deterministic Compatibility Rules
        </span>
        <h1 className="text-3xl font-bold text-white">AI PC Builder</h1>
        <p className="text-slate-400 text-sm mt-1">
          Tell us your budget and use case — we&apos;ll assemble a build from real, in-stock products and verify compatibility.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 mb-8"
      >
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Budget (₹)</label>
            <input
              type="number"
              min="1"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 80000"
              className="border rounded-lg px-3.5 py-2.5 w-44 text-sm"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Use Case</label>
            <select
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              className="border rounded-lg px-3.5 py-2.5 w-full text-sm"
            >
              {USE_CASES.map((uc) => (
                <option key={uc} value={uc}>{uc}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2.5 rounded-lg text-sm disabled:opacity-50 transition-colors"
          >
            {loading ? "Generating..." : "Generate Build"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4">
          <span className="text-xs text-slate-500">Quick budgets:</span>
          {BUDGET_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setBudget(String(preset))}
              className="text-xs px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              ₹{preset.toLocaleString()}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
          {error}
        </div>
      )}

      {loading && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl text-center py-16 px-6">
          <div className="w-10 h-10 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-base font-medium text-white">
            Analyzing catalog and assembling your build...
          </p>
          <p className="text-xs text-slate-400 mt-1">This can take up to 10–15 seconds.</p>
        </div>
      )}

      {result && !loading && (
        <div>
          {/* Compatibility summary banner */}
          <div
            className={`p-5 rounded-2xl mb-6 border ${
              result.overallCompatible
                ? "bg-emerald-500/10 border-emerald-500/30"
                : "bg-amber-500/10 border-amber-500/30"
            }`}
          >
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
              <h3 className="font-semibold text-white">
                {result.overallCompatible ? "All compatibility checks passed" : "Compatibility warnings detected"}
              </h3>
              <span className="text-lg font-bold text-cyan-400">
                Total: ₹{totalSuggestedPrice.toLocaleString()}
              </span>
            </div>
            <ul className="text-sm space-y-1.5">
              {result.compatibilityResults.map((r, i) => (
                <li key={i} className={r.compatible ? "text-emerald-300" : "text-rose-300"}>
                  <span className="font-semibold">{r.check}:</span> {r.reason}
                </li>
              ))}
            </ul>
          </div>

          {/* Save build section */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 mb-8 flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Name this build (e.g. My AI Gaming PC)"
              value={buildName}
              onChange={(e) => setBuildName(e.target.value)}
              className="border rounded-lg px-3.5 py-2 flex-1 min-w-[220px] text-sm"
            />
            <button
              onClick={handleSaveBuild}
              disabled={saving}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-5 py-2 rounded-lg text-sm disabled:opacity-50 transition-colors"
            >
              {saving ? "Saving..." : "Save This Build"}
            </button>
          </div>
          {saveMessage && (
            <p className="text-emerald-400 text-sm mb-6">
              {saveMessage}{" "}
              <Link to="/builds" className="underline font-medium hover:text-emerald-300">
                View Saved Builds →
              </Link>
            </p>
          )}

          {/* Recommended products */}
          <h3 className="text-lg font-semibold text-white mb-4">Recommended Components</h3>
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
