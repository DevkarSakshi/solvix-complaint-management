
import { useEffect, useState } from "react";
import API from "./api";
import {
  LayoutDashboard, PlusCircle, Search, MessageSquare,
  CheckCircle, Clock, AlertCircle, Trash2, RefreshCw
} from "lucide-react";
import "./App.css";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [view, setView] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [trackingId, setTrackingId] = useState("");
  const [tracked, setTracked] = useState(null);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", category: "Technical",
    subject: "", description: "", priority: "Medium"
  });

  const loadComplaints = async () => {
    try {
      const { data } = await API.get("/complaints");
      setComplaints(data);
    } catch {
      setMessage("Unable to load complaints. Check backend connection.");
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const submitComplaint = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/complaints", form);
      setMessage(`Complaint submitted! Your ID: ${data.complaint.complaintId}`);
      setForm({
        name: "", email: "", category: "Technical",
        subject: "", description: "", priority: "Medium"
      });
      loadComplaints();
      setView("dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Submission failed.");
    }
  };

  const trackComplaint = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.get(
        `/complaints/track/${encodeURIComponent(trackingId.trim())}`
      );
      setTracked(data);
      setMessage("");
    } catch {
      setTracked(null);
      setMessage("Complaint not found. Please check the ID.");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/complaints/${id}`, { status });
      loadComplaints();
    } catch {
      setMessage("Unable to update status.");
    }
  };

  const deleteComplaint = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await API.delete(`/complaints/${id}`);
      loadComplaints();
    } catch {
      setMessage("Unable to delete complaint.");
    }
  };

  const filtered = complaints.filter(c =>
    `${c.name} ${c.subject} ${c.complaintId}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { label: "Total Complaints", value: complaints.length, icon: MessageSquare },
    { label: "Pending", value: complaints.filter(c => c.status === "Pending").length, icon: Clock },
    { label: "In Progress", value: complaints.filter(c => c.status === "In Progress").length, icon: AlertCircle },
    { label: "Resolved", value: complaints.filter(c => c.status === "Resolved").length, icon: CheckCircle }
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">◈ Solvix</div>
        <p className="side-label">WORKSPACE</p>
        <button onClick={() => setView("dashboard")} className={view === "dashboard" ? "active" : ""}><LayoutDashboard size={18}/> Dashboard</button>
        <button onClick={() => setView("create")} className={view === "create" ? "active" : ""}><PlusCircle size={18}/> New Complaint</button>
        <button onClick={() => {setView("track"); setTracked(null);}} className={view === "track" ? "active" : ""}><Search size={18}/> Track Complaint</button>
        <div className="sidebar-bottom">Complaint Resolution Platform<br/>Version 1.0</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><span className="eyebrow">SOLVIX WORKSPACE</span><h2>{view === "create" ? "Submit a Complaint" : view === "track" ? "Track Your Complaint" : "Dashboard Overview"}</h2></div>
          <button className="refresh" onClick={loadComplaints}><RefreshCw size={16}/> Refresh</button>
        </header>

        {message && <div className="notice">{message}<button onClick={() => setMessage("")}>×</button></div>}

        {view === "dashboard" && <>
          <div className="welcome"><div><h2>Manage every issue, in one place.</h2><p>Monitor complaints and keep resolutions moving.</p></div><button onClick={() => setView("create")}>+ New Complaint</button></div>
          <div className="stats">{stats.map(({label,value,icon:Icon})=><div className="stat" key={label}><div className="stat-icon"><Icon size={20}/></div><p>{label}</p><h2>{value}</h2></div>)}</div>
          <section className="panel">
            <div className="panel-heading"><div><h3>Recent Complaints</h3><p>Review and manage submitted issues</p></div><input placeholder="Search complaints..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
            <div className="table-wrap"><table><thead><tr><th>Complaint ID</th><th>Subject</th><th>Customer</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>{filtered.map(c=><tr key={c._id}><td>{c.complaintId}</td><td>{c.subject}</td><td>{c.name}</td><td><span className={`priority ${c.priority.toLowerCase()}`}>{c.priority}</span></td><td><select value={c.status} onChange={e=>updateStatus(c._id,e.target.value)}><option>Pending</option><option>In Progress</option><option>Resolved</option><option>Rejected</option></select></td><td><button className="delete" onClick={()=>deleteComplaint(c._id)}><Trash2 size={16}/></button></td></tr>)}
              {filtered.length===0 && <tr><td colSpan="6" className="empty">No complaints found.</td></tr>}</tbody>
            </table></div>
          </section>
        </>}

        {view === "create" && <section className="panel form-panel"><h3>Tell us what happened</h3><p>Fill in the details below to register your issue.</p>
          <form onSubmit={submitComplaint}>
            <div className="form-grid">
              <label>Full Name<input required minLength="2" placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
              <label>Email Address<input required type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
              <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Technical</option><option>Billing</option><option>Service</option><option>Other</option></select></label>
              <label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label>
              <label className="full">Subject<input required minLength="5" maxLength="100" placeholder="Briefly describe your issue" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label>
              <label className="full">Description<textarea required minLength="10" maxLength="1000" rows="5" placeholder="Explain your issue..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
            </div>
            <button className="primary" type="submit">Submit Complaint</button>
          </form>
        </section>}

        {view === "track" && <section className="panel track-panel"><h3>Track your complaint</h3><p>Enter the complaint ID received after submission.</p><form onSubmit={trackComplaint}><input required placeholder="Example: SOL-12345678" value={trackingId} onChange={e=>setTrackingId(e.target.value)}/><button className="primary">Track</button></form>
          {tracked && <div className="tracked"><h3>{tracked.subject}</h3><p>Complaint ID: {tracked.complaintId}</p><p>Customer: {tracked.name}</p><p>Category: {tracked.category}</p><strong>Status: {tracked.status}</strong></div>}
        </section>}
        <footer>© 2026 Solvix · Complaint & Issue Resolution Platform</footer>
      </main>
    </div>
  );
}

export default App;
