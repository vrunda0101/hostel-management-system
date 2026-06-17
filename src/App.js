import { useState } from "react";

const initialComplaints = [
  { id: "C-001", name: "Arjun Sharma", room: "B-101", cat: "Water", title: "No water supply since morning", desc: "Water supply cut off since 6 AM. Unable to use bathroom or kitchen.", status: "Open", date: "2026-06-05" },
  { id: "C-002", name: "Priya Singh", room: "A-204", cat: "WiFi", title: "WiFi not working in Block A", desc: "Router on 2nd floor Block A stopped working. Students can't attend online classes.", status: "In Progress", date: "2026-06-04" },
  { id: "C-003", name: "Rahul Mehta", room: "C-312", cat: "Electricity", title: "Power outage in corridor", desc: "Corridor lights on 3rd floor C block off for 2 days. Safety concern at night.", status: "Resolved", date: "2026-06-03" },
  { id: "C-004", name: "Sneha Patel", room: "B-205", cat: "Cleanliness", title: "Bathroom not cleaned for 3 days", desc: "Common bathroom on ground floor not cleaned. Extremely unhygienic.", status: "Open", date: "2026-06-05" },
  { id: "C-005", name: "Vikram Nair", room: "A-108", cat: "Security", title: "Main gate lock broken", desc: "The main gate lock is broken. Anyone can enter without verification.", status: "In Progress", date: "2026-06-04" },
];

const CATEGORIES = [
  { name: "Water", icon: "💧" },
  { name: "Electricity", icon: "⚡" },
  { name: "WiFi", icon: "📶" },
  { name: "Cleanliness", icon: "🧹" },
  { name: "Security", icon: "🔒" },
  { name: "Other", icon: "📦" },
];

const statusStyle = {
  Open: { bg: "#3a1f0a", color: "#f97316" },
  "In Progress": { bg: "#0f1e3a", color: "#60a5fa" },
  Resolved: { bg: "#0a2e1a", color: "#4ade80" },
};

const cardBorder = {
  Open: "#e85d04",
  "In Progress": "#3b82f6",
  Resolved: "#22c55e",
};

function StatusBadge({ status }) {
  const s = statusStyle[status] || statusStyle["Open"];
  return (
    <span style={{ background: s.bg, color: s.color, fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 500 }}>
      {status}
    </span>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "#fff", color: "#111", fontSize: 13, padding: "10px 20px", borderRadius: 10, zIndex: 999, whiteSpace: "nowrap", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
      {msg}
    </div>
  );
}

function App() {
  const [tab, setTab] = useState("submit");
  const [complaints, setComplaints] = useState(initialComplaints);
  const [counter, setCounter] = useState(6);
  const [toast, setToast] = useState("");
  const [sName, setSName] = useState("");
  const [sRoom, setSRoom] = useState("");
  const [sCat, setSCat] = useState("");
  const [sDesc, setSDesc] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState("All");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const submitComplaint = () => {
    if (!sName || !sRoom || !sCat || !sDesc) {
      showToast("Please fill all fields and select a category");
      return;
    }
    const id = `C-00${counter}`;
    setCounter(counter + 1);
    setComplaints([
      { id, name: sName, room: sRoom, cat: sCat, title: `${sCat} issue — Room ${sRoom}`, desc: sDesc, status: "Open", date: new Date().toISOString().slice(0, 10) },
      ...complaints,
    ]);
    setSName(""); setSRoom(""); setSCat(""); setSDesc("");
    showToast(`Complaint ${id} submitted!`);
  };

  const updateStatus = (id, status) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status } : c));
    showToast(`Status updated to "${status}"`);
  };

  const openCount = complaints.filter(c => c.status === "Open").length;
  const progCount = complaints.filter(c => c.status === "In Progress").length;
  const resCount = complaints.filter(c => c.status === "Resolved").length;

  const searchResults = complaints.filter(c => {
    const q = query.toLowerCase();
    const matchQ = !q || c.title.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.room.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    const matchCat = filterCat === "All" || c.cat === filterCat;
    return matchQ && matchCat;
  });

  const selectedComplaint = complaints.find(c => c.id === selectedId);
  const inputStyle = { width: "100%", background: "#2a2a2a", border: "1px solid #3a3a3a", borderRadius: 10, color: "#fff", fontSize: 14, padding: "12px 14px", outline: "none" };

  return (
    <div style={{ background: "#111", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>

      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid #2a2a2a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ background: "#1e3a5f", borderRadius: 12, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
            ⚠️
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>Complaint Management</div>
            <div style={{ color: "#888", fontSize: 13 }}>Submit and track hostel complaints</div>
          </div>
        </div>
        <div style={{ color: "#666", fontSize: 24, cursor: "pointer" }}>⋯</div>
      </div>

      {/* MAIN */}
      <div style={{ maxWidth: 540, margin: "24px auto", background: "#1a1a1a", borderRadius: 16, padding: 24 }}>

        {/* Tabs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 28 }}>
          {[["submit", "➕", "Submit"], ["track", "📋", "Track"], ["search", "🔍", "Search"]].map(([id, icon, label]) => (
            <button key={id} onClick={() => { setTab(id); setSelectedId(null); }}
              style={{ background: tab === id ? "#fff" : "#2a2a2a", border: `1px solid ${tab === id ? "#fff" : "#3a3a3a"}`, color: tab === id ? "#111" : "#ccc", padding: "13px 10px", borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
              {icon} {label}
            </button>
          ))}
        </div>

        {/* SUBMIT */}
        {tab === "submit" && (
          <div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 8 }}>Your name</label>
              <input style={inputStyle} placeholder="e.g. Rahul Sharma" value={sName} onChange={e => setSName(e.target.value)} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 8 }}>Room number</label>
              <input style={inputStyle} placeholder="e.g. B-204" value={sRoom} onChange={e => setSRoom(e.target.value)} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 8 }}>Category</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                {CATEGORIES.map(({ name, icon }) => (
                  <button key={name} onClick={() => setSCat(name)}
                    style={{ background: sCat === name ? "#333" : "#2a2a2a", border: `1px solid ${sCat === name ? "#888" : "#3a3a3a"}`, color: sCat === name ? "#fff" : "#ccc", padding: "16px 8px", borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 22 }}>{icon}</span>{name}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 8 }}>Description</label>
              <textarea style={{ ...inputStyle, resize: "none", height: 110 }} placeholder="Describe the issue in detail..." value={sDesc} onChange={e => setSDesc(e.target.value)} />
            </div>
            <button onClick={submitComplaint}
              style={{ width: "100%", background: "#fff", color: "#111", border: "none", borderRadius: 10, padding: 14, fontSize: 14, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              🚀 Submit Complaint
            </button>
          </div>
        )}

        {/* TRACK */}
        {tab === "track" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
              {[["Open", openCount, "#f97316"], ["In Progress", progCount, "#60a5fa"], ["Resolved", resCount, "#4ade80"]].map(([label, count, color]) => (
                <div key={label} style={{ background: "#2a2a2a", border: "1px solid #3a3a3a", borderRadius: 10, padding: "12px 14px", textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 500, color, marginBottom: 2 }}>{count}</div>
                  <div style={{ fontSize: 11, color: "#666" }}>{label}</div>
                </div>
              ))}
            </div>
            {selectedComplaint ? (
              <div>
                <button onClick={() => setSelectedId(null)}
                  style={{ background: "#2a2a2a", border: "1px solid #3a3a3a", color: "#aaa", padding: "8px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", marginBottom: 14, display: "inline-flex", alignItems: "center", gap: 6 }}>
                  ← Back
                </button>
                <div style={{ background: "#2a2a2a", border: "1px solid #3a3a3a", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>{selectedComplaint.id} · Room {selectedComplaint.room} · {selectedComplaint.name}</div>
                  <div style={{ fontSize: 16, fontWeight: 500, color: "#fff", marginBottom: 8 }}>{selectedComplaint.title}</div>
                  <div style={{ marginBottom: 10 }}><StatusBadge status={selectedComplaint.status} /></div>
                  <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7, marginBottom: 14 }}>{selectedComplaint.desc}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 13, color: "#888" }}>Update status:</span>
                    <select value={selectedComplaint.status} onChange={e => updateStatus(selectedComplaint.id, e.target.value)}
                      style={{ background: "#1a1a1a", border: "1px solid #3a3a3a", color: "#ccc", padding: "6px 10px", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {complaints.map(c => (
                  <div key={c.id} onClick={() => setSelectedId(c.id)}
                    style={{ background: "#2a2a2a", border: "1px solid #3a3a3a", borderLeft: `3px solid ${cardBorder[c.status]}`, borderRadius: 10, padding: "14px 16px", cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: "#666" }}>{c.id} · {c.date}</span>
                      <StatusBadge status={c.status} />
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#eee", marginBottom: 4 }}>{c.title}</div>
                    <div style={{ fontSize: 12, color: "#777" }}>🏠 {c.room} · {c.name} · {c.cat}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SEARCH */}
        {tab === "search" && (
          <div>
            <div style={{ position: "relative", marginBottom: 14 }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#555", fontSize: 16 }}>🔍</span>
              <input style={{ ...inputStyle, paddingLeft: 38 }} placeholder="Search complaints..." value={query} onChange={e => setQuery(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {["All", ...CATEGORIES.map(c => c.name)].map(cat => (
                <button key={cat} onClick={() => setFilterCat(cat)}
                  style={{ fontSize: 12, padding: "5px 12px", borderRadius: 20, border: "1px solid #3a3a3a", background: filterCat === cat ? "#444" : "#2a2a2a", color: filterCat === cat ? "#fff" : "#888", cursor: "pointer" }}>
                  {cat}
                </button>
              ))}
            </div>
            {searchResults.length === 0 ? (
              <div style={{ textAlign: "center", padding: "2rem", color: "#555", fontSize: 13 }}>No complaints found</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {searchResults.map(c => (
                  <div key={c.id}
                    style={{ background: "#2a2a2a", border: "1px solid #3a3a3a", borderLeft: `3px solid ${cardBorder[c.status]}`, borderRadius: 10, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: "#666" }}>{c.id} · {c.date}</span>
                      <StatusBadge status={c.status} />
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#eee", marginBottom: 4 }}>{c.title}</div>
                    <div style={{ fontSize: 12, color: "#777" }}>🏠 {c.room} · {c.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
      <Toast msg={toast} />
    </div>
  );
}

export default App;