import React, { useState, useEffect } from 'react';
import { KanbanSquare, ArrowLeft, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { authService } from '../services/authService';

const ResetPassword = ({ onNavigate, defaultToken }) => {
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (defaultToken) {
      setToken(defaultToken);
    }
  }, [defaultToken]);

  const validate = () => {
    const errors = {};
    if (!token.trim()) {
      errors.token = 'Reset token is required';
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
      const data = await authService.resetPassword(token.trim(), password);
      if (data.success) {
        setSuccess(true);
      } else {
        setError(data.message || 'Failed to reset password');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 
        'Failed to reset password. The token may be invalid or expired.'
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
          <h2 className="auth-title">Reset Password</h2>
          <p className="auth-subtitle">
            {!success 
              ? 'Enter your reset token and choose a secure new password'
              : 'Your password has been successfully updated'
            }
          </p>
        </div>

        {error && (
          <div className="alert-banner error" style={{ marginBottom: '1.5rem' }}>
            <span>{error}</span>
          </div>
        )}

        {!success ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="token">Reset Token</label>
              <input
                id="token"
                type="text"
                className={`input-field ${validationErrors.token ? 'input-error' : ''}`}
                placeholder="Paste the reset token here"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                disabled={loading}
                required
              />
              {validationErrors.token && (
                <p className="input-error-text">{validationErrors.token}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">New Password</label>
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
              <label className="form-label" htmlFor="confirmPassword">Confirm New Password</label>
              <input
                id="confirmPassword"
                type="password"
                className={`input-field ${validationErrors.confirmPassword ? 'input-error' : ''}`}
                placeholder="Re-enter new password"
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
                  <ShieldAlert size={18} />
                  <span>Update Password</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
            <div style={{ color: '#10b981', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <CheckCircle2 size={48} />
            </div>
            
            <div className="alert-banner success" style={{ 
              background: 'rgba(16, 185, 129, 0.1)', 
              color: '#10b981', 
              border: '1px solid rgba(16, 185, 129, 0.2)',
              padding: '0.75rem 1rem',
              borderRadius: '6px',
              fontSize: '0.9rem',
              textAlign: 'center',
              width: '100%'
            }}>
              <span>Your password has been changed successfully!</span>
            </div>

            <button 
              onClick={() => onNavigate('login')} 
              className="btn btn-primary" 
              style={{ width: '100%' }}
            >
              Back to Sign In
            </button>
          </div>
        )}

        <div className="auth-footer" style={{ marginTop: '1.5rem' }}>
          <a 
            href="#login" 
            className="auth-link"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('login');
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Login</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
