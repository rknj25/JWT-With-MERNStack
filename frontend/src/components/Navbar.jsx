
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {

  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  const handleLogout = () => {

    // Remove JWT token
    localStorage.removeItem('token');

    // Remove user information
    localStorage.removeItem('user');

    // Redirect to login
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/signup">
          JWT Authentication
        </Link>

        <div className="d-flex gap-2">

          {token ? (
            <>
              <Link
                to="/profile"
                className="btn btn-outline-light"
              >
                Profile
              </Link>

              <button
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                className="btn btn-outline-light"
              >
                Signup
              </Link>

              <Link
                to="/login"
                className="btn btn-primary"
              >
                Login
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
