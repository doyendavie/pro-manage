// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import ProjectForm from "../ProjectForm";
import "./Dashboard.css";
import { FaBars, FaEdit, FaTrash, FaMoon, FaSun } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortOrder, setSortOrder] = useState("Newest");
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  // Fetch user and projects
  useEffect(() => {
    const fetchUserAndProjects = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        navigate("/login"); // redirect if not authenticated
        return;
      }

      setUser(user);

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.id); // only user's projects
      if (!error) setProjects(data);
    };

    fetchUserAndProjects();
  }, [navigate]);

  const handleProjectAdded = (newProject) => {
    setProjects((prev) => [newProject, ...prev.filter(p => p.id !== newProject.id)]);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (!error) setProjects(projects.filter((p) => p.id !== id));
    }
  };

  // Filter and sort
  let displayedProjects = filterStatus === "All"
    ? projects
    : projects.filter((p) => p.status === filterStatus);

  displayedProjects.sort((a, b) => {
    if (sortOrder === "Newest") return new Date(b.created_at) - new Date(a.created_at);
    if (sortOrder === "Oldest") return new Date(a.created_at) - new Date(b.created_at);
    return 0;
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className={`dashboard ${darkMode ? "dark-mode" : ""}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="logo">ProManage</div>
          <FaBars className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)} />
        </div>
        <ul>
          <li>Dashboard</li>
          <li>My Projects</li>
          <li>Settings</li>
          <li onClick={handleLogout}>Logout</li>
          <li onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FaSun /> : <FaMoon />} Dark Mode
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <div className="dashboard-header">
          <h1>Welcome, {user?.email}</h1>
          <button onClick={() => { setEditingProject(null); setShowForm(true); }}>
            + Add Project
          </button>
        </div>

        {/* Filter and Sort */}
        <div className="filter-section">
          <label>Filter by Status: </label>
          <select onChange={(e) => setFilterStatus(e.target.value)} value={filterStatus}>
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <label style={{ marginLeft: "1rem" }}>Sort by: </label>
          <select onChange={(e) => setSortOrder(e.target.value)} value={sortOrder}>
            <option>Newest</option>
            <option>Oldest</option>
          </select>
        </div>

        {/* Projects List */}
        <div className="projects-list">
          {displayedProjects.map((project) => (
            <div key={project.id} className={`project-card ${project.status.replace(" ", "-")}`}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="status">{project.status}</span>
              <div className="project-actions">
                <FaEdit onClick={() => { setEditingProject(project); setShowForm(true); }} />
                <FaTrash onClick={() => handleDelete(project.id)} />
              </div>
            </div>
          ))}
        </div>

        {/* Modal Form */}
        {showForm && (
          <ProjectForm
            existingProject={editingProject}
            onProjectAdded={handleProjectAdded}
            onClose={() => setShowForm(false)}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
