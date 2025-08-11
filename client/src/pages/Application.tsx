import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import '../styles/auth.css';

export default function Application() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    API.get('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => alert('Unauthorized'));
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/signin';
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Welcome to the Application</h1>
          {user && <p className="auth-subtitle">Logged in as: {user.email}</p>}
        </div>

        <div className="auth-actions">
          <button className="auth-button" onClick={logout}>Logout</button>
        </div>

        <div className="auth-footer">
          You are successfully authenticated.
        </div>
      </div>
    </div>
  );
}