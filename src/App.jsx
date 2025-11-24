import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Profile from "./components/Profile";

export default function App() {
 
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false); // FIXED
  const [showDropdown, setShowDropdown] = useState(false);


  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setIsLoggedIn(true);
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setShowDropdown(false);
    setShowDashboard(false);
    toast.success("Logged out successfully!");
  };

  // Handle dashboard navigation
  const handleDashboardClick = () => {
    setShowDashboard(true);
    setShowDropdown(false);
    toast.success("Opening Dashboard!");
  };

  return (
    <div>
      <Navbar
        isLoggedIn={isLoggedIn}
        onLoginClick={() => {
          setShowLogin(true);
          setShowSignup(false);
        }}
        onSignupClick={() => {
          setShowSignup(true);
          setShowLogin(false);
        }}
        onLogout={handleLogout}
        onDashboardClick={handleDashboardClick}
      />


      {showDashboard ? (
        <Profile/>
      ) : (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            height: "90vh",
            background: "#cccccc",
            color: "white",
            flexDirection: "column",
          }}
        >
          <h1>Welcome to the To Do App 🚀</h1>
        </div>
      )}

      {/* Login Popup */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }}
          onLoginSuccess={(user) => {
            localStorage.setItem("user", JSON.stringify(user));
            setIsLoggedIn(true);
            setShowLogin(false);
          }}
        />
      )}

    
      {showSignup && (
        <Signup
          onClose={() => setShowSignup(false)}
          onSwitchToLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
