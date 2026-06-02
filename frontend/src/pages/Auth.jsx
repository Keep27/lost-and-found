import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const res = await api.post(endpoint, form);
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
    setLoading(false);
  };

  const S = {
    page: { maxWidth: 420, margin: "60px auto", padding: "0 24px" },
    tag: { fontSize: 12, color: "#f5c518", letterSpacing: "2px",
      textTransform: "uppercase", marginBottom: 16 },
    heading: { fontSize: 32, fontWeight: 700, letterSpacing: "-1px", margin: "0 0 8px" },
    sub: { color: "#888", fontSize: 14, marginBottom: 32 },
    label: { fontSize: 11, color: "#888", letterSpacing: "1px",
      textTransform: "uppercase", marginBottom: 6, display: "block" },
    input: { width: "100%", background: "#161616", border: "1px solid #2a2a2a",
      color: "#f0ece3", padding: "12px 14px", fontSize: 14,
      fontFamily: "inherit", boxSizing: "border-box", outline: "none",
      marginBottom: 16 },
    btn: { width: "100%", background: "#f5c518", color: "#0d0d0d", border: "none",
      padding: "14px", fontSize: 13, fontWeight: 700, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px", marginTop: 8 },
    error: { background: "#3d0000", border: "1px solid #ff6b6b", color: "#ff6b6b",
      padding: "12px 16px", fontSize: 13, marginBottom: 16 },
    divider: { height: 1, background: "#2a2a2a", margin: "24px 0" },
    switch: { textAlign: "center", fontSize: 13, color: "#666", marginTop: 20 },
    switchBtn: { background: "none", border: "none", color: "#f5c518",
      cursor: "pointer", fontSize: 13, fontFamily: "inherit" },
  };

  return (
    <div style={S.page}>
      <div style={S.tag}>Zambia University of Technology</div>
      <h2 style={S.heading}>{mode === "login" ? "Welcome back." : "Create account."}</h2>
      <p style={S.sub}>{mode === "login" ? "Sign in to report or claim items." : "Join the Lost & Found network."}</p>
      <div style={S.divider} />

      {error && <div style={S.error}>⚠ {error}</div>}

      {mode === "register" && (
        <>
          <label style={S.label}>Full Name</label>
          <input style={S.input} name="name" placeholder="Mwansa Banda"
            value={form.name} onChange={handle} />
        </>
      )}

      <label style={S.label}>Student Email</label>
      <input style={S.input} name="email" type="email"
        placeholder="s2024001@zut.ac.zm" value={form.email} onChange={handle} />

      <label style={S.label}>Password</label>
      <input style={S.input} name="password" type="password"
        placeholder="••••••••" value={form.password} onChange={handle} />

      <button style={S.btn} onClick={submit} disabled={loading}>
        {loading ? "Please wait..." : mode === "login" ? "Sign In →" : "Create Account →"}
      </button>

      <div style={S.switch}>
        {mode === "login" ? "Don't have an account? " : "Already have an account? "}
        <button style={S.switchBtn}
          onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
          {mode === "login" ? "Register" : "Sign In"}
        </button>
      </div>
    </div>
  );
}