
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Handle login submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'https://jwt-with-mernstack-1.onrender.com/api/login',
        form
      );

      // Store JWT token
      localStorage.setItem('token', res.data.token);

      // Store user details
      localStorage.setItem(
        'user',
        JSON.stringify(res.data.user)
      );

      setMessage(res.data.message);
      setError(false);

      setTimeout(() => {
        navigate('/profile');
      }, 1000);

    } catch (err) {
      setMessage(
        err.response?.data?.message || 'Login Failed'
      );
      setError(true);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              User Login
            </h2>

            {message && (
              <div className={`alert ${error ? 'alert-danger' : 'alert-success'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Login
              </button>

            </form>

            <p className="text-center mt-3">
              Don't have an account?{' '}
              <Link to="/signup">Signup</Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
