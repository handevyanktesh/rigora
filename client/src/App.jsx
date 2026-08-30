import { Routes, Route } from "react-router-dom";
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
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="/builds" element={<ProtectedRoute><BuildsList /></ProtectedRoute> }/>
        <Route path="/builds/new" element={<ProtectedRoute><BuildEditor /></ProtectedRoute>} />
        <Route path="/builds/:id" element={<ProtectedRoute><BuildEditor /></ProtectedRoute>} />
        <Route path="/ai-builder" element={<ProtectedRoute><AiBuilder /></ProtectedRoute>}/>
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>}/>
      </Routes>
    </>
  );
}

export default App;