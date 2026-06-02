import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import ReportItem from "./pages/ReportItem";
import ItemDetail from "./pages/ItemDetail";

export default function App() {
  return (
    <div style={{ background: "#0d0d0d", minHeight: "100vh", color: "#f0ece3",
      fontFamily: "'DM Mono', 'Courier New', monospace" }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/items/:id" element={<ItemDetail />} />
      </Routes>
    </div>
  );
}