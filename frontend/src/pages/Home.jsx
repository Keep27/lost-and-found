import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

const CATEGORIES = ["All", "Electronics", "Documents", "Personal", "Clothing", "Other"];

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    api.get("/items")
      .then(res => setItems(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = items.filter(item => {
    const catMatch = filter === "All" || item.category === filter;
    const statMatch = statusFilter === "all" || item.status === statusFilter;
    return catMatch && statMatch;
  });

  const lost = items.filter(i => i.status === "lost").length;
  const found = items.filter(i => i.status === "found").length;

  const S = {
    page: { padding: "40px 32px", maxWidth: 1100, margin: "0 auto" },
    heading: { fontSize: 36, fontWeight: 700, letterSpacing: "-1px", lineHeight: 1.1, margin: "0 0 8px" },
    sub: { color: "#888", fontSize: 14, marginBottom: 32 },
    btn: { background: "#f5c518", color: "#0d0d0d", border: "none", padding: "10px 22px",
      fontSize: 13, fontWeight: 700, cursor: "pointer", textTransform: "uppercase",
      letterSpacing: "0.5px" },
    btnOutline: { background: "none", color: "#f5c518", border: "1px solid #f5c518",
      padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
    statGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 36 },
    statBox: { background: "#161616", border: "1px solid #2a2a2a", padding: "20px 24px" },
    statNum: { fontSize: 32, fontWeight: 700, color: "#f5c518" },
    statLabel: { fontSize: 12, color: "#666", textTransform: "uppercase", letterSpacing: "1px" },
    tag: { background: "#1e1e1e", border: "1px solid #2a2a2a", padding: "6px 14px",
      fontSize: 12, cursor: "pointer", letterSpacing: "0.5px", color: "#f0ece3" },
    tagActive: { background: "#f5c518", color: "#0d0d0d", border: "1px solid #f5c518", fontWeight: 700 },
    filters: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 },
    dividerV: { width: 1, background: "#2a2a2a", margin: "0 4px" },
    count: { fontSize: 12, color: "#555", marginBottom: 20 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 },
    card: { background: "#161616", border: "1px solid #2a2a2a", padding: 20,
      cursor: "pointer", transition: "border-color 0.2s" },
    cardImg: { height: 120, display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 48, marginBottom: 16, background: "#1e1e1e", borderRadius: 2, overflow: "hidden" },
    cardTitle: { fontSize: 16, fontWeight: 700, marginBottom: 6 },
    cardMeta: { fontSize: 12, color: "#666", marginBottom: 12 },
    chipLost: { display: "inline-block", padding: "3px 10px", fontSize: 11, fontWeight: 700,
      letterSpacing: "1px", textTransform: "uppercase", borderRadius: 2,
      background: "#3d0000", color: "#ff6b6b" },
    chipFound: { display: "inline-block", padding: "3px 10px", fontSize: 11, fontWeight: 700,
      letterSpacing: "1px", textTransform: "uppercase", borderRadius: 2,
      background: "#003d1a", color: "#51cf66" },
    chipCat: { display: "inline-block", padding: "3px 10px", fontSize: 11,
      background: "#1e1e1e", color: "#888", marginBottom: 12, marginLeft: 6 },
    btnSm: { background: "#f5c518", color: "#0d0d0d", border: "none", padding: "7px 16px",
      fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase" },
    empty: { textAlign: "center", padding: "80px 20px", color: "#555" },
    loading: { textAlign: "center", padding: "80px 20px", color: "#555", fontSize: 14 },
  };

  return (
    <div style={S.page}>
      {/* Hero */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ fontSize: 12, color: "#f5c518", letterSpacing: "2px",
          textTransform: "uppercase", marginBottom: 10 }}>
          Zambia University of Technology
        </div>
        <h1 style={S.heading}>
          Lost something?<br />
          <span style={{ color: "#f5c518" }}>We'll help you find it.</span>
        </h1>
        <p style={S.sub}>A central hub for reporting and recovering lost items across campus.</p>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={S.btn} onClick={() => navigate("/report")}>+ Report Item</button>
          {!user && (
            <button style={S.btnOutline} onClick={() => navigate("/auth")}>Sign In</button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={S.statGrid}>
        {[
          [items.length, "Total Items"],
          [lost, "Items Lost"],
          [found, "Items Found"],
        ].map(([n, l]) => (
          <div key={l} style={S.statBox}>
            <div style={S.statNum}>{n}</div>
            <div style={S.statLabel}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={S.filters}>
        {["all", "lost", "found"].map(s => (
          <button key={s}
            style={statusFilter === s ? { ...S.tag, ...S.tagActive } : S.tag}
            onClick={() => setStatusFilter(s)}>
            {s === "all" ? "All Items" : s === "lost" ? "🔴 Lost" : "🟢 Found"}
          </button>
        ))}
        <div style={S.dividerV} />
        {CATEGORIES.map(c => (
          <button key={c}
            style={filter === c ? { ...S.tag, ...S.tagActive } : S.tag}
            onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <div style={S.count}>{filtered.length} item{filtered.length !== 1 ? "s" : ""}</div>

      {/* Items Grid */}
      {loading ? (
        <div style={S.loading}>Loading items...</div>
      ) : filtered.length === 0 ? (
        <div style={S.empty}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
          <div>No items found. Be the first to report one.</div>
        </div>
      ) : (
        <div style={S.grid}>
          {filtered.map(item => (
            <div key={item.id} style={S.card}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#f5c518"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
              onClick={() => navigate(`/items/${item.id}`)}>

              <div style={S.cardImg}>
                {item.image_url
                  ? <img src={`http://localhost:5000${item.image_url}`}
                      alt={item.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : <span>📦</span>
                }
              </div>

              <div style={{ display: "flex", justifyContent: "space-between",
                alignItems: "flex-start", marginBottom: 8 }}>
                <div style={S.cardTitle}>{item.title}</div>
                <span style={item.status === "lost" ? S.chipLost : S.chipFound}>
                  {item.status}
                </span>
              </div>

              <div style={S.cardMeta}>
                📍 {item.location || "Unknown"} · {new Date(item.created_at).toLocaleDateString()}
              </div>

              <span style={S.chipCat}>{item.category}</span>

              <br />
              <button style={{ ...S.btnSm, marginTop: 12 }}
                onClick={e => { e.stopPropagation(); navigate(`/items/${item.id}`); }}>
                View Details →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}