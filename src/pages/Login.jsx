import React, { useState } from "react";
import { supabase } from "../supabaseClient"; 
import { useNavigate } from "react-router-dom"; 
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let result;
      if (isSignup) {
        result = await supabase.auth.signUp({
          email,
          password,
        });
      } else {
        result = await supabase.auth.signInWithPassword({
          email,
          password,
        });
      }

      if (result.error) {
        alert(result.error.message);
      } else {
        // ✅ redirect user after login/signup
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-right">
        <div className="auth-container">
          <h1>{isSignup ? "Sign Up" : "Login"}</h1>

          <div className="auth-tabs">
            <button
              className={isSignup ? "" : "active"}
              onClick={() => setIsSignup(false)}
            >
              Login
            </button>
            <button
              className={isSignup ? "active" : ""}
              onClick={() => setIsSignup(true)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label>Email:</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Password:</label>
            <input
              type="password"
              required
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">
              {loading
                ? isSignup
                  ? "Signing up..."
                  : "Logging in..."
                : isSignup
                ? "Sign Up"
                : "Login"}
            </button>
          </form>

          <p className="toggle-text">
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <span onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? "Login" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
