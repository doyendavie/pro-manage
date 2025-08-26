import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(""); // for inline messages
  const navigate = useNavigate();

  // Detect environment for redirect
  const redirectUrl =
    import.meta.env.VITE_PROD_URL || "https://pro-manage-dun.vercel.app"; //window.location.origin;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setNotification(""); // clear previous notifications

    try {
      if (isSignup) {
        // Sign up with redirect
        const { data, error } = await supabase.auth.signUp(
          { email, password },
          { redirectTo: redirectUrl + "/dashboard" }
        );

        if (error) {
          setNotification("Signup failed: " + error.message);
        } else {
          setNotification(
            "Signup successful! Please check your email to verify your account."
          );
          setEmail("");
          setPassword("");
        }
      } else {
        // Login
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setNotification("Login failed: " + error.message);
        } else {
          setNotification("Login successful! Redirecting...");
          setTimeout(() => {
            navigate("/dashboard");
          }, 1000);
        }
      }
    } catch (err) {
      console.error("Auth error:", err);
      setNotification("Something went wrong!");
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
              onClick={() => {
                setIsSignup(false);
                setNotification("");
              }}
            >
              Login
            </button>
            <button
              className={isSignup ? "active" : ""}
              onClick={() => {
                setIsSignup(true);
                setNotification("");
              }}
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

          {notification && (
            <p
              style={{
                marginTop: "1rem",
                color: notification.includes("successful") ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {notification}
            </p>
          )}

          <p className="toggle-text">
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <span
              onClick={() => {
                setIsSignup(!isSignup);
                setNotification("");
              }}
            >
              {isSignup ? "Login" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
