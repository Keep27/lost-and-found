import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function ReportItem() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    type: "lost", title: "", category: "", location: "", description: ""
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if not logged in
  if (!user) {
    return (
      <div style={{ padding: "80px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Login Required</div>
        <div style={{ color: "#888", marginBottom: 24 }}>You must be signed in to report an item.</div>
        <button style={{ background: "#f5c518", color: "#0d0d0d", border: "none",
          padding: "12px 28px", fontWeight: 700, cursor: "pointer",
          textTransform: "uppercase", fontSize: 13 }}
          onClick={() => navigate("/auth")}>
          Sign In →
        </button>
      </div>
    );
  }

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("category", form.category);
      data.append("location", form.location);
      data.append("status", form.type);
      if (image) data.append("image", image);

      await api.post("/items", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit. Try again.");
    }
    setLoading(false);
  };

  const S = {
    page: { maxWidth: 560, margin: "0 auto", padding: "40px 24px" },
    heading: { fontSize: 28, fontWeight: 700, letterSpacing: "-1px", margin: "0 0 8px" },
    sub: { color: "#888", fontSize: 14, marginBottom: 28 },
    stepBar: { display: "flex", gap: 8, marginBottom: 32 },
    step: { flex: 1, height: 4, background: "#2a2a2a" },
    stepActive: { flex: 1, height: 4, background: "#f5c518" },
    stepTag: { fontSize: 12, color: "#f5c518", letterSpacing: "1px",
      textTransform: "uppercase", marginBottom: 20 },
    label: { fontSize: 11, color: "#888", letterSpacing: "1px",
      textTransform: "uppercase", marginBottom: 6, display: "block" },
    input: { width: "100%", background: "#161616", border: "1px solid #2a2a2a",
      color: "#f0ece3", padding: "12px 14px", fontSize: 14, fontFamily: "inherit",
      boxSizing: "border-box", outline: "none", marginBottom: 16 },
    select: { width: "100%", background: "#161616", border: "1px solid #2a2a2a",
      color: "#f0ece3", padding: "12px 14px", fontSize: 14, fontFamily: "inherit",
      boxSizing: "border-box", outline: "none", marginBottom: 16 },
    textarea: { width: "100%", background: "#161616", border: "1px solid #2a2a2a",
      color: "#f0ece3", padding: "12px 14px", fontSize: 14, fontFamily: "inherit",
      boxSizing: "border-box", outline: "none", marginBottom: 16,
      height: 100, resize: "vertical" },
    typeBtn: { flex: 1, padding: "20px 12px", border: "2px solid #2a2a2a",
      background: "#161616", color: "#f0ece3", cursor: "pointer",
      fontFamily: "inherit", fontSize: 14, fontWeight: 700,
      textAlign: "center", letterSpacing: "0.5px" },
    typeBtnActive: { flex: 1, padding: "20px 12px", border: "2px solid #f5c518",
      background: "#1e1a00", color: "#f5c518", cursor: "pointer",
      fontFamily: "inherit", fontSize: 14, fontWeight: 700,
      textAlign: "center", letterSpacing: "0.5px" },
    btn: { background: "#f5c518", color: "#0d0d0d", border: "none",
      padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
    btnOutline: { background: "none", color: "#f5c518", border: "1px solid #f5c518",
      padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
    btnRow: { display: "flex", gap: 12, marginTop: 8 },
    uploadBox: { border: "2px dashed #2a2a2a", padding: "40px 20px",
      textAlign: "center", marginBottom: 20, cursor: "pointer" },
    error: { background: "#3d0000", border: "1px solid #ff6b6b",
      color: "#ff6b6b", padding: "12px 16px", fontSize: 13, marginBottom: 16 },
  };

  return (
    <div style={S.page}>
      <h2 style={S.heading}>Report an Item</h2>
      <p style={S.sub}>Fill in the details so others can identify this item.</p>

      {/* Progress bar */}
      <div style={S.stepBar}>
        {[1, 2, 3].map(n => (
          <div key={n} style={step >= n ? S.stepActive : S.step} />
        ))}
      </div>

      {error && <div style={S.error}>⚠ {error}</div>}

      {/* STEP 1 — Type */}
      {step === 1 && (
        <div>
          <div style={S.stepTag}>Step 1 — Item Type</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
            <button
              style={form.type === "lost" ? S.typeBtnActive : S.typeBtn}
              onClick={() => setForm({ ...form, type: "lost" })}>
              🔴<br />
              <span style={{ fontSize: 12, marginTop: 8, display: "block" }}>
                I LOST something
              </span>
            </button>
            <button
              style={form.type === "found" ? S.typeBtnActive : S.typeBtn}
              onClick={() => setForm({ ...form, type: "found" })}>
              🟢<br />
              <span style={{ fontSize: 12, marginTop: 8, display: "block" }}>
                I FOUND something
              </span>
            </button>
          </div>
          <button style={S.btn} onClick={() => setStep(2)}>Next →</button>
        </div>
      )}

      {/* STEP 2 — Details */}
      {step === 2 && (
        <div>
          <div style={S.stepTag}>Step 2 — Item Details</div>

          <label style={S.label}>Item Name *</label>
          <input style={S.input} name="title" placeholder="e.g. Black Laptop Bag"
            value={form.title} onChange={handle} />

          <label style={S.label}>Category *</label>
          <select style={S.select} name="category"
            value={form.category} onChange={handle}>
            <option value="">Select category...</option>
            <option>Electronics</option>
            <option>Documents</option>
            <option>Personal</option>
            <option>Clothing</option>
            <option>Other</option>
          </select>

          <label style={S.label}>Location (where lost/found) *</label>
          <input style={S.input} name="location"
            placeholder="e.g. Library Block B, Room 204"
            value={form.location} onChange={handle} />

          <label style={S.label}>Description</label>
          <textarea style={S.textarea} name="description"
            placeholder="Describe the item in detail — color, brand, markings..."
            value={form.description} onChange={handle} />

          <div style={S.btnRow}>
            <button style={S.btnOutline} onClick={() => setStep(1)}>← Back</button>
            <button style={S.btn} onClick={() => {
              if (!form.title || !form.category || !form.location) {
                setError("Please fill in all required fields.");
                return;
              }
              setError("");
              setStep(3);
            }}>Next →</button>
          </div>
        </div>
      )}

      {/* STEP 3 — Photo */}
      {step === 3 && (
        <div>
          <div style={S.stepTag}>Step 3 — Photo (Optional)</div>

          <label htmlFor="imgUpload" style={S.uploadBox}>
            {preview
              ? <img src={preview} alt="preview"
                  style={{ maxHeight: 200, maxWidth: "100%", objectFit: "contain" }} />
              : <>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>📷</div>
                  <div style={{ fontSize: 14, color: "#888" }}>
                    Click to upload a photo of the item
                  </div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 6 }}>
                    JPG, PNG up to 5MB
                  </div>
                </>
            }
          </label>
          <input id="imgUpload" type="file" accept="image/*"
            style={{ display: "none" }} onChange={handleImage} />

          <div style={S.btnRow}>
            <button style={S.btnOutline} onClick={() => setStep(2)}>← Back</button>
            <button style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}
              onClick={submit} disabled={loading}>
              {loading ? "Submitting..." : "Submit Report ✓"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}