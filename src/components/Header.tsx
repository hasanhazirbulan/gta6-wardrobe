import { useWardrobe } from "../store/useWardrobe";

export function Header() {
  const { bag, toggleBag, bagOpen } = useWardrobe();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b border-[#ff2d7833] bg-[#060810cc] backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span className="text-xl font-black tracking-widest uppercase text-glow-pink" style={{ color: "#ff2d78" }}>
          GTA VI
        </span>
        <span className="text-xl font-black tracking-widest uppercase text-glow-cyan" style={{ color: "#00f5ff" }}>
          WARDROBE
        </span>
      </div>

      <button
        onClick={toggleBag}
        className="relative flex items-center gap-2 px-3 py-1.5 rounded border text-sm font-semibold transition-all"
        style={{
          borderColor: bagOpen ? "#00f5ff" : "#ff2d7866",
          color: bagOpen ? "#00f5ff" : "#ff2d78",
          boxShadow: bagOpen ? "0 0 8px #00f5ff66" : undefined,
        }}
      >
        <span>🛍</span>
        <span>Bag</span>
        {bag.length > 0 && (
          <span
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
            style={{ background: "#ff2d78", color: "#060810" }}
          >
            {bag.length}
          </span>
        )}
      </button>
    </header>
  );
}
