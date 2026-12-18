import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/dashboard");
        setData(res.data);
      } catch (err) {
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (error) return <p className="p-8 text-center text-rose-400">{error}</p>;

  const countComponents = (components) => {
    if (!components) return 0;
    return Object.values(components).filter(Boolean).length;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, {data.name}</h1>
          <p className="text-slate-400 text-sm mt-1">Overview of your builds, cart, and saved parts.</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/ai-builder"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            AI Builder
          </Link>
          <Link
            to="/builds/new"
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            + New Build
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <Link
          to="/cart"
          className="bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-6 transition-colors"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Items in Cart</p>
          <p className="text-4xl font-extrabold text-cyan-400 mt-2">{data.cartCount}</p>
        </Link>
        <Link
          to="/wishlist"
          className="bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-6 transition-colors"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Wishlist Items</p>
          <p className="text-4xl font-extrabold text-cyan-400 mt-2">{data.wishlistCount}</p>
        </Link>
        <Link
          to="/builds"
          className="bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-6 transition-colors"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Saved Builds</p>
          <p className="text-4xl font-extrabold text-cyan-400 mt-2">{data.buildsCount}</p>
        </Link>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Recent Builds</h2>
        <Link to="/builds" className="text-cyan-400 text-sm hover:text-cyan-300">
          View all →
        </Link>
      </div>

      {data.recentBuilds.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-sm">
          No builds yet.{" "}
          <Link to="/builds/new" className="text-cyan-400 hover:underline">
            Start one manually
          </Link>{" "}
          or{" "}
          <Link to="/ai-builder" className="text-cyan-400 hover:underline">
            try the AI Builder
          </Link>
          .
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {data.recentBuilds.map((build) => (
            <Link
              key={build._id}
              to={`/builds/${build._id}`}
              className="bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 rounded-xl p-4 flex justify-between items-center transition-colors"
            >
              <span className="font-medium text-white">{build.name}</span>
              <span className="text-cyan-400 text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                {countComponents(build.components)} / 8 components
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
