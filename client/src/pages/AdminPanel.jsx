import { useState, useEffect } from "react";
import API from "../api/axios";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "users") fetchUsers();
  }, [activeTab]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await API.put(`/admin/users/${userId}/role`, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update role");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

      <div className="flex gap-4 border-b mb-6">
        <button
          onClick={() => setActiveTab("users")}
          className={`pb-2 px-2 ${activeTab === "users" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-500"}`}
        >
          Users
        </button>
        <button
          onClick={() => setActiveTab("products")}
          className={`pb-2 px-2 ${activeTab === "products" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-500"}`}
        >
          Products
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {activeTab === "users" && (
        <>
          {loading ? (
            <p>Loading users...</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b">
                    <td className="py-2">{u.name}</td>
                    <td className="py-2">{u.email}</td>
                    <td className="py-2">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        className="border p-1 rounded"
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {activeTab === "products" && (
        <p className="text-gray-500">
          Product management reuses the existing admin-gated Product CRUD endpoints
          (Phase 3.2) — build this UI following the same table + form pattern as Users above.
        </p>
      )}
    </div>
  );
};

export default AdminPanel;