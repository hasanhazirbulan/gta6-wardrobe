import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Header } from "./components/Header";
import { Wardrobe } from "./pages/Wardrobe";
import { Stores } from "./pages/Stores";
import { StoreDetail } from "./pages/StoreDetail";

function Nav() {
  const base = "text-xs px-3 py-1.5 rounded-full border transition-all";
  const active = { borderColor: "#ff2d78", color: "#ff2d78", background: "#ff2d7811" };
  const inactive = { borderColor: "#252f45", color: "#6b7280", background: "transparent" };

  return (
    <nav className="flex gap-2 px-4 py-2 border-b flex-shrink-0" style={{ borderColor: "#1a2235" }}>
      <NavLink
        to="/"
        end
        className={base}
        style={({ isActive }) => (isActive ? active : inactive)}
      >
        👗 Wardrobe
      </NavLink>
      <NavLink
        to="/stores"
        className={base}
        style={({ isActive }) => (isActive ? active : inactive)}
      >
        🏪 Stores
      </NavLink>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col" style={{ background: "#060810" }}>
        <Header />
        <Nav />

        <div className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<Wardrobe />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/stores/:id" element={<StoreDetail />} />
          </Routes>
        </div>

        <footer
          className="text-center text-xs py-3"
          style={{ color: "#374151", borderTop: "1px solid #1a2235" }}
        >
          Fan-made project · Not affiliated with or endorsed by Rockstar Games ·{" "}
          <a href="https://www.rockstargames.com/newswire/article/o96k8oa12948a8/the-rockstar-games-publisher-policy" target="_blank" rel="noreferrer" style={{ color: "#6b7280" }}>
            Fan Content Policy
          </a>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
