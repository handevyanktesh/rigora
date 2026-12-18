import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import BuildsList from "./pages/BuildsList";
import BuildEditor from "./pages/BuildEditor";
import AiBuilder from "./pages/AiBuilder";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
          <Route path="/builds" element={<ProtectedRoute><BuildsList /></ProtectedRoute>} />
          <Route path="/builds/new" element={<ProtectedRoute><BuildEditor /></ProtectedRoute>} />
          <Route path="/builds/:id" element={<ProtectedRoute><BuildEditor /></ProtectedRoute>} />
          <Route path="/ai-builder" element={<ProtectedRoute><AiBuilder /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />
          <Route
            path="*"
            element={
              <div className="max-w-xl mx-auto px-6 py-24 text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">404</p>
                <h1 className="text-3xl font-bold mt-2">Page not found</h1>
                <p className="text-slate-400 mt-2">The page you are looking for does not exist.</p>
                <Link
                  to="/"
                  className="inline-block mt-6 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2.5 rounded-lg transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        Rigora — AI-Powered Custom PC Builder &amp; Compatibility Engine
      </footer>
    </div>
  );
}

export default App;
