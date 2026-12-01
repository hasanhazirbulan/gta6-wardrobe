import { useState } from "react";
import { toPng } from "html-to-image";
import { useWardrobe } from "../store/useWardrobe";

export function SnapshotModal() {
  const { snapshotOpen, setSnapshotOpen, equipped, hairColor } = useWardrobe();
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!snapshotOpen) return null;

  async function capture() {
    setLoading(true);
    const el = document.getElementById("mannequin-capture");
    if (!el) { setLoading(false); return; }
    try {
      const url = await toPng(el, { cacheBust: true, pixelRatio: 2 });
      setImgUrl(url);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }

  function download() {
    if (!imgUrl) return;
    const a = document.createElement("a");
    a.href = imgUrl;
    a.download = "gta6-outfit.png";
    a.click();
  }

  function close() {
    setImgUrl(null);
    setSnapshotOpen(false);
  }

  const equippedCount = Object.keys(equipped).length;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" style={{ background: "#000000cc" }}>
      <div
        className="rounded-xl border w-full max-w-sm flex flex-col gap-4 p-5"
        style={{ background: "#0d1117", borderColor: "#ff2d7844" }}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-base" style={{ color: "#ff2d78" }}>📸 Outfit Snapshot</h2>
          <button onClick={close} data-testid="snapshot-close" className="text-sm" style={{ color: "#6b7280" }}>✕ Close</button>
        </div>

        {/* Outfit summary */}
        <div className="rounded-lg border p-3 space-y-1" style={{ borderColor: "#252f45", background: "#111827" }}>
          <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#6b7280" }}>
            {equippedCount} piece{equippedCount !== 1 ? "s" : ""} equipped
          </p>
          {Object.entries(equipped).map(([slot, item]) => (
            <div key={slot} className="flex justify-between text-xs">
              <span style={{ color: "#9ca3af" }}>{item.name}</span>
              <span style={{ color: "#f5e642" }}>${item.price.toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between text-xs font-bold pt-1 border-t mt-1" style={{ borderColor: "#252f45" }}>
            <span style={{ color: "#e2e8f0" }}>Total</span>
            <span style={{ color: "#f5e642" }}>
              ${Object.values(equipped).reduce((s, i) => s + i.price, 0).toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs" style={{ color: "#6b7280" }}>Hair:</span>
            <span className="w-4 h-4 rounded-full border border-white/20 inline-block" style={{ background: hairColor }} />
          </div>
        </div>

        {/* Image preview */}
        {imgUrl && (
          <div className="rounded-lg overflow-hidden border" style={{ borderColor: "#252f45" }}>
            <img src={imgUrl} alt="Outfit snapshot" className="w-full" />
          </div>
        )}

        <div className="flex gap-2">
          {!imgUrl ? (
            <button
              onClick={capture}
              disabled={loading || equippedCount === 0}
              className="flex-1 py-2.5 rounded font-bold text-sm transition-all disabled:opacity-40"
              style={{ background: "#ff2d78", color: "#060810" }}
            >
              {loading ? "Capturing…" : "📷 Capture"}
            </button>
          ) : (
            <>
              <button
                onClick={download}
                className="flex-1 py-2.5 rounded font-bold text-sm"
                style={{ background: "#ff2d78", color: "#060810" }}
              >
                ⬇ Download PNG
              </button>
              <button
                onClick={() => setImgUrl(null)}
                className="px-3 py-2.5 rounded border text-sm"
                style={{ borderColor: "#252f45", color: "#9ca3af" }}
              >
                Retry
              </button>
            </>
          )}
        </div>

        {equippedCount === 0 && (
          <p className="text-center text-xs" style={{ color: "#6b7280" }}>
            Equip at least one item first.
          </p>
        )}

        <p className="text-center text-xs" style={{ color: "#374151" }}>
          Fan-made — not affiliated with Rockstar Games
        </p>
      </div>
    </div>
  );
}
