import React, { useState } from "react";

export default function Navbar({
  isLoggedIn,
  onLoginClick,
  onSignupClick,
  onLogout,
  onDashboardClick
}) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(6px)",
        padding: "10px",
      }}
    >
      <div className="container-fluid">
        <h3 style={{ color: "white", cursor: "pointer" }}>To Do App</h3>

        <div className="d-flex align-items-center">
          {!isLoggedIn ? (
            <>
              <button
                className="btn btn-light mx-2"
                onClick={onLoginClick}
              >
                Login
              </button>

              <button
                className="btn btn-warning"
                onClick={onSignupClick}
              >
                Signup
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-info"
                onClick={onDashboardClick}
              >
                Profile
              </button>

              <button
                className="btn btn-danger"
                onClick={onLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
