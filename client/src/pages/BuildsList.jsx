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

  // Count how many of the 8 possible slots are actually filled
  const countComponents = (components) => {
    if (!components) return 0;
    return Object.values(components).filter(Boolean).length;
  };

  if (loading) return <p className="p-8 text-center">Loading builds...</p>;
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Saved Builds</h1>
        <Link
          to="/builds/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + New Build
        </Link>
      </div>

      {builds.length === 0 ? (
        <p className="text-gray-500">You haven't saved any builds yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {builds.map((build) => (
            <div key={build._id} className="border rounded p-4 flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{build.name}</h3>
                <p className="text-gray-500 text-sm">
                  {countComponents(build.components)} / 8 components •{" "}
                  {new Date(build.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-3">
                <Link to={`/builds/${build._id}`} className="text-blue-600 hover:underline">
                  Edit
                </Link>
                <button
                  onClick={() => deleteBuild(build._id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuildsList;