import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function ItemDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claimed, setClaimed] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api.get(`/items/${id}`)
      .then(res => setItem(res.data))
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleClaim = async () => {
    if (!user) { navigate("/auth"); return; }
    try {
      await api.patch(`/items/${id}`, { status: "found" });
      setClaimed(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this item?")) return;
    setDeleting(true);
    try {
      await api.delete(`/items/${id}`);
      navigate("/");
    } catch (err) {
      console.error(err);
      setDeleting(false);
    }
  };

  const S = {
    page: { maxWidth: 1100, margin: "0 auto", padding: "40px 32px" },
    back: { background: "none", border: "none", color: "#f5c518", cursor: "pointer",
      fontSize: 13, fontFamily: "inherit", textTransform: "uppercase",
      letterSpacing: "0.5px", marginBottom: 32, padding: 0 },
    grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 },
    imgBox: { background: "#161616", border: "1px solid #2a2a2a",
      height: 340, display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: 96, overflow: "hidden" },
    img: { width: "100%", height: "100%", objectFit: "cover" },
    chipLost: { display: "inline-block", padding: "4px 12px", fontSize: 11,
      fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
      background: "#3d0000", color: "#ff6b6b", marginRight: 8 },
    chipFound: { display: "inline-block", padding: "4px 12px", fontSize: 11,
      fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
      background: "#003d1a", color: "#51cf66", marginRight: 8 },
    chipCat: { display: "inline-block", padding: "4px 12px", fontSize: 11,
      background: "#1e1e1e", color: "#888" },
    heading: { fontSize: 32, fontWeight: 700, letterSpacing: "-1px",
      margin: "12px 0 8px" },
    meta: { color: "#888", fontSize: 14, marginBottom: 24 },
    divider: { height: 1, background: "#2a2a2a", margin: "24px 0" },
    label: { fontSize: 11, color: "#888", letterSpacing: "1px",
      textTransform: "uppercase", marginBottom: 6, display: "block" },
    value: { fontSize: 15, marginBottom: 20, lineHeight: 1.6, color: "#ccc" },
    btn: { background: "#f5c518", color: "#0d0d0d", border: "none",
      padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
    btnOutline: { background: "none", color: "#f5c518", border: "1px solid #f5c518",
      padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
    btnDanger: { background: "none", color: "#ff6b6b", border: "1px solid #ff6b6b",
      padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
    successBox: { background: "#003d1a", border: "1px solid #51cf66",
      padding: 16, color: "#51cf66", fontSize: 14 },
    loading: { textAlign: "center", padding: "80px 20px", color: "#555" },
    ownerBadge: { background: "#1e1a00", border: "1px solid #f5c518",
      color: "#f5c518", padding: "8px 14px", fontSize: 12,
      marginBottom: 16, display: "inline-block" },
  };

  if (loading) return <div style={S.loading}>Loading item...</div>;
  if (!item) return null;

  const isOwner = user && user.id === item.user_id;

  return (
    <div style={S.page}>
      <button style={S.back} onClick={() => navigate("/")}>← Back to Items</button>

      <div style={S.grid}>
        {/* Left — Image */}
        <div>
          <div style={S.imgBox}>
            {item.image_url
              ? <img src={`http://localhost:5000${item.image_url}`}
                  alt={item.title} style={S.img} />
              : <span>📦</span>
            }
          </div>
        </div>

        {/* Right — Info */}
        <div>
          <div>
            <span style={item.status === "lost" ? S.chipLost : S.chipFound}>
              {item.status}
            </span>
            <span style={S.chipCat}>{item.category}</span>
          </div>

          <h2 style={S.heading}>{item.title}</h2>
          <p style={S.meta}>
            Reported on {new Date(item.created_at).toLocaleDateString("en-GB", {
              day: "numeric", month: "long", year: "numeric"
            })}
          </p>

          {isOwner && (
            <div style={S.ownerBadge}>⭐ You reported this item</div>
          )}

          <div style={S.divider} />

          <div>
            <span style={S.label}>Location</span>
            <div style={S.value}>📍 {item.location || "Not specified"}</div>

            <span style={S.label}>Description</span>
            <div style={S.value}>
              {item.description || "No description provided."}
            </div>
          </div>

          <div style={S.divider} />

          {/* Actions */}
          {claimed ? (
            <div style={S.successBox}>
              ✅ Claim submitted! The security office will contact you within 24 hours.
            </div>
          ) : (
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {!isOwner && (
                <button style={S.btn} onClick={handleClaim}>
                  {item.status === "found" ? "Claim This Item" : "I Found This!"}
                </button>
              )}
              <button style={S.btnOutline} onClick={() => navigate("/")}>
                Back
              </button>
              {isOwner && (
                <button style={S.btnDanger}
                  onClick={handleDelete} disabled={deleting}>
                  {deleting ? "Deleting..." : "Delete Item"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}