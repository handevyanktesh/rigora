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

  if (loading) return <p className="p-8 text-center">Loading dashboard...</p>;
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>;

  const countComponents = (components) => {
    if (!components) return 0;
    return Object.values(components).filter(Boolean).length;
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Welcome back, {data.name}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link to="/cart" className="border rounded-lg p-6 text-center hover:shadow-md">
          <p className="text-3xl font-bold text-blue-600">{data.cartCount}</p>
          <p className="text-gray-500 mt-1">Items in Cart</p>
        </Link>
        <Link to="/wishlist" className="border rounded-lg p-6 text-center hover:shadow-md">
          <p className="text-3xl font-bold text-blue-600">{data.wishlistCount}</p>
          <p className="text-gray-500 mt-1">Wishlist Items</p>
        </Link>
        <Link to="/builds" className="border rounded-lg p-6 text-center hover:shadow-md">
          <p className="text-3xl font-bold text-blue-600">{data.buildsCount}</p>
          <p className="text-gray-500 mt-1">Saved Builds</p>
        </Link>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Recent Builds</h2>
        <Link to="/builds" className="text-blue-600 text-sm hover:underline">View all</Link>
      </div>

      {data.recentBuilds.length === 0 ? (
        <p className="text-gray-500">
          No builds yet. <Link to="/builds/new" className="text-blue-600">Start one</Link> or{" "}
          <Link to="/ai-builder" className="text-blue-600">try the AI Builder</Link>.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {data.recentBuilds.map((build) => (
            <Link
              key={build._id}
              to={`/builds/${build._id}`}
              className="border rounded p-4 flex justify-between items-center hover:shadow-sm"
            >
              <span className="font-medium">{build.name}</span>
              <span className="text-gray-500 text-sm">
                {countComponents(build.components)}/8 components
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;