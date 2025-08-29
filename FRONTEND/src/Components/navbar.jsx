// Navbar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const rawUser = localStorage.getItem("user");

  const isLoggedIn = !!token;
  const user = rawUser && rawUser !== "undefined" ? JSON.parse(rawUser) : null;
  const isAdmin = user?.role === "admin"; // ✅ Admin check


const handleLogout = () => {
  // remove only auth data
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  // show toast (global toast container stays mounted in App.jsx)
  toast.success("👋 Logged out successfully!");

  // navigate to a public page to avoid AdminRoute redirect loops
  navigate("/login", { replace: true });
};

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 py-2 sticky-top">
        <div className="container-fluid">
          {/* Logo */}
          <NavLink
            className="navbar-brand d-flex align-items-center fw-bold fs-4 text-primary"
            to="/"
            end
          >
            <Logo />
          </NavLink>

          {/* Toggle for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navLinks"
            aria-controls="navLinks"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links */}
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navLinks"
          >
            <ul className="navbar-nav align-items-center gap-3">
              {/* Common Links */}
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/services">
                  Services
                </NavLink>
              </li>

              {!isLoggedIn ? (
                <>
                  {/* Guest Links */}
                  <li className="nav-item">
                    <NavLink
                      className="btn btn-outline-primary px-3"
                      to="/login"
                    >
                      Login
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="btn btn-primary px-3" to="/register">
                      Register
                    </NavLink>
                  </li>
                </>
              ) : (
                <>
                  {/* Greeting */}
                  <li className="nav-item">
                    <span className="nav-link fw-semibold text-primary">
                      👋 Hi, {user?.name || "User"}
                    </span>
                  </li>

                  {/* User-only routes */}
                  {!isAdmin && (
                    <>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/dashboard">
                          Dashboard
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/myorders">
                          My Orders
                        </NavLink>
                      </li>
                    </>
                  )}

                  {/* Admin-only routes */}
                  {isAdmin && (
                    <>
                      <li className="nav-item">
                        <NavLink
                          className="nav-link fw-bold text-danger"
                          to="/admin/dashboard"
                        >
                          ⚡ Admin Dashboard
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/admin/bookings">
                          All Orders
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/admin/services-manage">
                          Manage Services
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/admin/manage-users">
                          Manage Users
                        </NavLink>
                      </li>
                    </>
                  )}

                  {/* Logout */}
                  <li className="nav-item">
                    <button
                      onClick={handleLogout}
                      className="btn btn-outline-danger px-3"
                    >
                      Logout
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
};

export default Navbar;
