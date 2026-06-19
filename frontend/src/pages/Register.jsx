import React, { useState } from 'react';
import { KanbanSquare, UserPlus } from 'lucide-react';
import { authService } from '../services/authService';

const Register = ({ onRegisterSuccess, onNavigate }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (username.trim().length < 3) {
      errors.username = 'Username must be at least 3 characters long';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long';
    }
    if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setError('');
      setLoading(true);
      const data = await authService.register(username.trim(), email.trim(), password);
      if (data.success) {
        onRegisterSuccess(data.user);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 
        'Failed to connect to server. Please ensure the backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-panel auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <KanbanSquare size={36} />
          </div>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Get started with your ProjectPortal profile</p>
        </div>

        {error && (
          <div className="alert-banner error">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              className={`input-field ${validationErrors.username ? 'input-error' : ''}`}
              placeholder="e.g. johndoe"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              required
            />
            {validationErrors.username && (
              <p className="input-error-text">{validationErrors.username}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className={`input-field ${validationErrors.email ? 'input-error' : ''}`}
              placeholder="e.g. john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
            {validationErrors.email && (
              <p className="input-error-text">{validationErrors.email}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className={`input-field ${validationErrors.password ? 'input-error' : ''}`}
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
            {validationErrors.password && (
              <p className="input-error-text">{validationErrors.password}</p>
            )}
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              className={`input-field ${validationErrors.confirmPassword ? 'input-error' : ''}`}
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              required
            />
            {validationErrors.confirmPassword && (
              <p className="input-error-text">{validationErrors.confirmPassword}</p>
            )}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? (
              <div className="spinner" style={{ width: '1.25rem', height: '1.25rem', borderWidth: '2px' }} />
            ) : (
              <>
                <UserPlus size={18} />
                <span>Sign Up</span>
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <span>Already have an account? </span>
          <a 
            href="#login" 
            className="auth-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('login');
            }}
          >
            Sign In
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
