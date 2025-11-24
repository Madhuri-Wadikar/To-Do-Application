import React, { useState } from "react";
import { toast } from "react-toastify";

export default function Login({ onClose, onSwitchToSignup, onLoginSuccess}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8081/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then(async (res) => {
        if (res.ok) {
          const user = await res.json();
          localStorage.setItem("user", JSON.stringify(user));
          toast.success(`Welcome, ${user.firstName}!`);
          onLoginSuccess(user);
          onClose();
        } else {
          toast.error("Invalid email or password!");
        }
      })
      .catch(() => toast.error("Server not reachable!"));
    
    
  };
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "rgba(0, 0, 0, 0.4)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 20,
      }}
    >
      <div
        className="card p-4 shadow-lg position-relative"
        style={{
          width: "400px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderRadius: "15px",
        }}
      >
        <button
          onClick={onClose}
          className="btn-close position-absolute top-0 end-0 m-3"
        ></button>

        <h3 className="text-center mb-4 fw-bold text-dark">Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-semibold mt-3"
          >
            Login
          </button>

          <div className="text-center mt-3">
            <p>
              Don’t have an account?{" "}
              <span
                onClick={onSwitchToSignup}
                style={{ color: "blue", cursor: "pointer" }}
              >
                Sign Up
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
