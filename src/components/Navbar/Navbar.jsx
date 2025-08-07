import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">RPM System</div>
        <div className="navbar-links">
          <Link to="/">Dashboard</Link>
          <Link to="/profile">Profile</Link>
        </div>
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <div className="user-info">
              {user.email} | <strong>{user.role}</strong>
            </div>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <div className="navbar-links">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
