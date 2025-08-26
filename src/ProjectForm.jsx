import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

const ProjectForm = ({ existingProject, onProjectAdded, onClose }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [loading, setLoading] = useState(false);

  // Prefill if editing
  useEffect(() => {
    if (existingProject) {
      setTitle(existingProject.title);
      setDescription(existingProject.description);
      setStatus(existingProject.status);
    }
  }, [existingProject]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;

    if (!user) {
      alert("You must be logged in to add a project.");
      setLoading(false);
      return;
    }

    let res;
    if (existingProject) {
      // Update existing project
      const { data, error } = await supabase
        .from("projects")
        .update({ title, description, status })
        .eq("id", existingProject.id)
        .select()
        .single();
      res = { data, error };
    } else {
      // Insert new project
      const { data, error } = await supabase
        .from("projects")
        .insert([{ title, description, status, user_id: user.id }])
        .select()
        .single();
      res = { data, error };
    }

    if (res.error) {
      console.error(res.error);
      alert("Error saving project: " + res.error.message);
    } else {
      onProjectAdded(res.data);
      onClose();
    }

    setLoading(false);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{existingProject ? "Edit Project" : "Add Project"}</h2>
        <form onSubmit={handleSubmit}>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label>Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <div className="modal-actions">
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
