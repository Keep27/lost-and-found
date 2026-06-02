import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const S = {
    nav: { display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "18px 32px", borderBottom: "1px solid #2a2a2a",
      position: "sticky", top: 0, background: "#0d0d0d", zIndex: 100 },
    logo: { fontSize: 20, fontWeight: 700, color: "#f0ece3", textDecoration: "none" },
    links: { display: "flex", gap: 24, alignItems: "center" },
    link: { color: "#888", textDecoration: "none", fontSize: 13,
      textTransform: "uppercase", letterSpacing: "0.5px" },
    btn: { background: "#f5c518", color: "#0d0d0d", border: "none",
      padding: "8px 18px", fontWeight: 700, fontSize: 12, cursor: "pointer",
      textTransform: "uppercase", letterSpacing: "0.5px" },
  };

  return (
    <nav style={S.nav}>
      <Link to="/" style={S.logo}>
        LOST<span style={{ color: "#f5c518" }}>&</span>FOUND
        <span style={{ fontSize: 11, color: "#555", marginLeft: 8, fontWeight: 400 }}>ZUT</span>
      </Link>
      <div style={S.links}>
        <Link to="/" style={S.link}>Browse</Link>
        <Link to="/report" style={S.link}>Report</Link>
        {user ? (
          <>
            <span style={{ color: "#51cf66", fontSize: 13 }}>● {user.name}</span>
            <button style={S.btn} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/auth"><button style={S.btn}>Sign In</button></Link>
        )}
      </div>
    </nav>
  );
}