import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const rawUser = localStorage.getItem('user');

  const isLoggedIn = !!token;
  const user = rawUser && rawUser !== 'undefined' ? JSON.parse(rawUser) : null;
  const isAdmin = user?.role === 'admin'; // ✅ Admin check

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-light px-4 py-2 shadow-sm">
        <div className="container-fluid">
          <NavLink className="navbar-brand d-flex align-items-center" to="/" end>
            <Logo />
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navLinks"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navLinks">
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/services">Services</NavLink>
              </li>

              {!isLoggedIn ? (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/login">Login</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/register">Register</NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item d-flex align-items-center">
                    <span className="nav-link text-primary fw-bold">
                      Hi, {user?.name || "User"}
                    </span>
                  </li>

                  {/* ✅ User-only routes */}
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/myorders">My Orders</NavLink>
                  </li>

                  {/* ✅ Admin-only route */}
                  {isAdmin && (
                    <li className="nav-item">
                      <NavLink className="nav-link text-danger fw-bold" to="/admin/dashboard">
                        Admin Dashboard
                      </NavLink>
                    </li>
                  )}

                  <li className="nav-item">
                    <button
                      onClick={handleLogout}
                      className="btn btn-outline-danger btn-sm"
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
