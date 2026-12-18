import { useCallback, useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, ListTodo, Clock3, CheckCircle2, Plus, Search, Bell,
  ChevronDown, MoreHorizontal, Pencil, Trash2, Check, Circle, X,
  CalendarDays, Sparkles, Menu, Filter
} from "lucide-react";
import { taskService } from "./services/taskService";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "all", label: "All Tasks", icon: ListTodo },
  { id: "pending", label: "Pending", icon: Clock3 },
  { id: "completed", label: "Completed", icon: CheckCircle2 }
];

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await taskService.getAll();
      setTasks(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    return { total: tasks.length, completed, pending: tasks.length - completed,
      progress: tasks.length ? Math.round((completed / tasks.length) * 100) : 0 };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    let result = [...tasks];
    if (page === "pending") result = result.filter((task) => !task.completed);
    if (page === "completed") result = result.filter((task) => task.completed);
    if (search.trim()) {
      const term = search.toLowerCase();
      result = result.filter((task) => task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term));
    }
    return result;
  }, [tasks, page, search]);

  function openCreate() {
    setEditing(null); setTitle(""); setDescription(""); setError(""); setModal(true);
  }

  function openEdit(task) {
    setEditing(task); setTitle(task.title); setDescription(task.description || ""); setError(""); setModal(true);
  }

  async function saveTask(event) {
    event.preventDefault();
    if (!title.trim()) { setError("Please enter a task title."); return; }
    setSaving(true); setError("");
    try {
      if (editing) await taskService.update(editing._id, { title: title.trim(), description: description.trim() });
      else await taskService.create({ title: title.trim(), description: description.trim() });
      setModal(false); setNotice(editing ? "Task updated successfully." : "Task added successfully.");
      await loadTasks();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function toggleTask(task) {
    try {
      await taskService.update(task._id, { completed: !task.completed });
      setTasks((current) => current.map((item) => item._id === task._id ? { ...item, completed: !item.completed } : item));
    } catch (err) { setError(err.message); }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await taskService.remove(task._id);
      setTasks((current) => current.filter((item) => item._id !== task._id));
      setNotice("Task deleted.");
    } catch (err) { setError(err.message); }
  }

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const heading = page === "dashboard" ? "Good day!" : navigation.find((item) => item.id === page)?.label || "Tasks";

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Check size={21} strokeWidth={3} /></div><span>taskflow<span className="brand-dot">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => { setPage(id); setMobileNav(false); }}>
              <Icon size={18} /><span>{label}</span>
              {id === "all" && <span className="nav-count">{stats.total}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><div className="tip-icon"><Sparkles size={17} /></div><strong>Small steps, big results.</strong><p>Keep moving forward, one task at a time.</p></div>
          <div className="profile"><div className="avatar">J</div><div className="profile-copy"><strong>My Workspace</strong><span>Personal account</span></div><MoreHorizontal size={18} className="muted-icon" /></div>
        </div>
      </aside>
      {mobileNav && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={20} /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{heading}</strong></div>
          <div className="topbar-actions"><div className="today-pill"><CalendarDays size={15} /> {new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div><button className="icon-button notification" aria-label="Notifications"><Bell size={18} /></button><div className="top-avatar">J</div></div>
        </header>
        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow">YOUR PERSONAL TASK SPACE</div><h1>{heading} <span className="wave">✦</span></h1><p>{page === "dashboard" ? "Here’s what’s happening with your tasks today." : "Stay organised and keep your tasks moving."}</p></div>
            <button className="primary-button" onClick={openCreate}><Plus size={18} /> Add Task</button>
          </section>

          {error && !modal && <div className="alert error-alert"><span>{error}</span><button onClick={() => setError("")} aria-label="Dismiss"><X size={16} /></button></div>}
          {notice && <div className="alert success-alert"><CheckCircle2 size={17} /> {notice}</div>}

          {page === "dashboard" && <section className="stats-grid">
            <StatCard label="Total Tasks" value={stats.total} icon={<ListTodo size={19} />} tone="purple" note="Tasks in your workspace" />
            <StatCard label="Pending" value={stats.pending} icon={<Clock3 size={19} />} tone="orange" note="Still waiting for you" />
            <StatCard label="Completed" value={stats.completed} icon={<CheckCircle2 size={19} />} tone="green" note="Great work so far!" />
            <div className="progress-card"><div className="progress-top"><span>Overall progress</span><span className="progress-value">{stats.progress}%</span></div><div className="progress-track"><div className="progress-fill" style={{ width: `${stats.progress}%` }} /></div><p>{stats.completed} of {stats.total} tasks completed</p></div>
          </section>}

          <section className="tasks-panel">
            <div className="panel-heading"><div><h2>{page === "dashboard" ? "Your Tasks" : heading}</h2><p>{page === "dashboard" ? "A quick look at what you need to get done." : `${visibleTasks.length} task${visibleTasks.length === 1 ? "" : "s"} found`}</p></div>
              <div className="task-tools"><div className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." /></div>{page === "dashboard" && <button className="text-button" onClick={() => setPage("all")}>View all <span>→</span></button>}</div>
            </div>
            {page !== "dashboard" && <div className="filter-row"><Filter size={15} /><span>Showing</span><strong>{heading}</strong></div>}
            {loading ? <div className="empty-state"><div className="loader" /><p>Loading your tasks...</p></div> :
              visibleTasks.length === 0 ? <div className="empty-state"><div className="empty-icon"><ListTodo size={25} /></div><h3>{search ? "No matching tasks" : "Nothing here yet"}</h3><p>{search ? "Try another search term." : "Add a task to get your day started."}</p>{!search && <button className="secondary-button" onClick={openCreate}><Plus size={16} /> Create your first task</button>}</div> :
              <div className="task-list">{visibleTasks.map((task) => <article className={`task-row ${task.completed ? "task-done" : ""}`} key={task._id}>
                <button className={`check-button ${task.completed ? "checked" : ""}`} onClick={() => toggleTask(task)} aria-label={task.completed ? "Mark pending" : "Mark completed"}>{task.completed ? <Check size={15} /> : <Circle size={19} />}</button>
                <div className="task-main"><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}<span className="task-date"><CalendarDays size={13} /> Added {formatDate(task.createdAt)}</span></div>
                <span className={`status-pill ${task.completed ? "status-complete" : "status-pending"}`}>{task.completed ? "Completed" : "Pending"}</span>
                <div className="task-actions"><button onClick={() => openEdit(task)} aria-label="Edit task"><Pencil size={16} /></button><button onClick={() => deleteTask(task)} aria-label="Delete task"><Trash2 size={16} /></button></div>
              </article>)}</div>}
          </section>
          <footer className="footer-note">Made for a more organised day <span>♥</span></footer>
        </div>
      </main>
      {modal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(false); }}><form className="task-modal" onSubmit={saveTask}>
        <div className="modal-heading"><div><span className="eyebrow">{editing ? "UPDATE YOUR TASK" : "MAKE IT HAPPEN"}</span><h2>{editing ? "Edit task" : "Create a task"}</h2></div><button type="button" className="icon-button" onClick={() => setModal(false)} aria-label="Close"><X size={19} /></button></div>
        {error && <div className="alert error-alert">{error}</div>}
        <label htmlFor="task-title">Task title <span>*</span></label><input id="task-title" className="form-input" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} placeholder="e.g. Complete project documentation" autoFocus />
        <label htmlFor="task-description">Description <small>Optional</small></label><textarea id="task-description" className="form-input form-textarea" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={1000} placeholder="Add a few details about this task..." rows={4} />
        <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? "Saving..." : <>{editing ? "Save changes" : <><Plus size={17} /> Create task</>}</>}</button></div>
      </form></div>}
    </div>
  );
}

function StatCard({ label, value, icon, tone, note }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-note">{note}</span></div>;
}