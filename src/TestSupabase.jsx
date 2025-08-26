import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

const TestSupabase = () => {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase.from("projects").select("*");
      if (error) setError(error.message);
      else setProjects(data);
    };
    fetchProjects();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Supabase Test</h1>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {projects.length === 0 && !error && <p>No projects found.</p>}
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <strong>{p.title}</strong>: {p.description} ({p.status})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TestSupabase;
