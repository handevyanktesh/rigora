import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const BuildsList = () => {
  const [builds, setBuilds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBuilds = async () => {
    try {
      setLoading(true);
      const res = await API.get("/builds");
      setBuilds(res.data);
    } catch (err) {
      setError("Failed to load builds");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuilds();
  }, []);

  const deleteBuild = async (id) => {
    if (!window.confirm("Delete this build? This cannot be undone.")) return;
    try {
      await API.delete(`/builds/${id}`);
      setBuilds((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      setError("Failed to delete build");
    }
  };

  const countComponents = (components) => {
    if (!components) return 0;
    return Object.values(components).filter(Boolean).length;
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Saved Builds</h1>
          <p className="text-slate-400 text-sm mt-1">Manage and edit your custom PC configurations.</p>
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

      {builds.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center">
          <p className="text-slate-400">You haven&apos;t saved any builds yet.</p>
          <Link
            to="/builds/new"
            className="inline-block mt-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            Create Your First Build
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {builds.map((build) => {
            const count = countComponents(build.components);
            return (
              <div
                key={build._id}
                className="bg-slate-900/70 border border-slate-800 hover:border-slate-700 rounded-xl p-5 flex flex-wrap justify-between items-center gap-4 transition-colors"
              >
                <div>
                  <h3 className="font-semibold text-lg text-white">{build.name}</h3>
                  <p className="text-slate-400 text-xs mt-1">
                    <span className="text-cyan-400 font-medium">{count} / 8</span> components • Created{" "}
                    {new Date(build.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    to={`/builds/${build._id}`}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium px-3.5 py-1.5 rounded-lg border border-slate-700 transition-colors"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteBuild(build._id)}
                    className="text-xs text-rose-400 hover:text-rose-300 px-2.5 py-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BuildsList;
