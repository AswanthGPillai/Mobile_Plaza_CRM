
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo navigation only.
    // Replace with your authentication API.
    navigate('/admin');
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">
          Mobile <span>Plaza</span>
        </div>

        <h2>Welcome Back!</h2>
        <p className="login-subtitle">
          Sign in to your account to continue.
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          <div className="login-form-group">
            <label>User Name / Email Address</label>
            <input
              type="email"
              placeholder="Enter your user name / email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-form-group">
            <label>Password</label>

            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="login-options">
          

            <a href="#forgot-password">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>

        </form>

        <div className="login-footer">
          Mobile Plaza Management System
        </div>

      </div>

    </div>
  );
};

export default Login;
