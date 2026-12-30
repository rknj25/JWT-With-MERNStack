
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {

        // Get JWT token from localStorage
        const token = localStorage.getItem('token');

        // Check token availability
        if (!token) {
          navigate('/login');
          return;
        }

        // Call protected API
        const res = await axios.get(
          'https://jwt-with-mernstack-1.onrender.com/api/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data.user);

      } catch (error) {
        setMessage(
          error.response?.data?.message || 'Unable to fetch profile'
        );

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        navigate('/login');

      }
    };

    fetchProfile();

  }, [navigate]);

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              User Profile
            </h2>

            {message && (
              <div className="alert alert-danger">
                {message}
              </div>
            )}

            {user ? (
              <>
                <div className="mb-3">
                  <strong>Name:</strong> {user.name}
                </div>

                <div className="mb-3">
                  <strong>Email:</strong> {user.email}
                </div>

                <div className="mb-3">
                  <strong>User ID:</strong> {user._id}
                </div>

              </>
            ) : (
              <p className="text-center">
                Loading profile...
              </p>
            )}

          </div>

        </div>
      </div>

    </div>
  );
};

export default Profile;
