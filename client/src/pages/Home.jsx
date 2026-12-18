import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = ["CPU", "GPU", "RAM", "Motherboard", "PSU", "Storage", "Case", "Cooler"];

const FEATURES = [
  {
    title: "AI PC Builder",
    description: "Enter your budget and workload to get a complete 8-part build from real, in-stock inventory.",
    to: "/ai-builder",
    cta: "Try AI Builder",
  },
  {
    title: "Compatibility Engine",
    description: "Verify CPU socket, RAM generation, and PSU wattage headroom before you buy.",
    to: "/builds/new",
    cta: "Start a Build",
  },
  {
    title: "Component Catalog",
    description: "Browse, search, and compare specs across 8 PC hardware categories with live stock status.",
    to: "/products",
    cta: "Browse Parts",
  },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 sm:p-14">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/25 mb-5">
            AI-Assisted Custom PC Building
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Build your next rig with{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              verified compatibility
            </span>
            .
          </h1>
          <p className="text-slate-400 text-base sm:text-lg mt-4 leading-relaxed">
            Assemble custom 8-part PC builds, check socket, memory, and PSU wattage rules, or let Rigora&apos;s AI select an in-stock build tailored to your budget.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to={user ? "/ai-builder" : "/products"}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-cyan-500/20"
            >
              {user ? "Launch AI Builder" : "Browse Components"}
            </Link>
            <Link
              to={user ? "/builds/new" : "/register"}
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3 rounded-xl border border-slate-700 transition-colors"
            >
              {user ? "Custom Build Editor" : "Create Free Account"}
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-slate-700 transition-colors"
          >
            <div>
              <h2 className="text-lg font-bold text-white">{f.title}</h2>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">{f.description}</p>
            </div>
            <Link
              to={f.to}
              className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300 mt-5"
            >
              {f.cta} →
            </Link>
          </div>
        ))}
      </section>

      {/* Quick Category Pills */}
      <section className="mt-14">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Explore by Category</h2>
          <Link to="/products" className="text-sm text-cyan-400 hover:text-cyan-300">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/products?category=${encodeURIComponent(cat)}`}
              className="text-center py-3 px-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 text-sm font-medium text-slate-300 transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
