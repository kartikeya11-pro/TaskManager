import React, { useState } from 'react';
import { KanbanSquare, ArrowLeft, KeyRound, Copy, Check } from 'lucide-react';
import { authService } from '../services/authService';

const ForgotPassword = ({ onNavigate, onSetResetToken }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [generatedToken, setGeneratedToken] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    try {
      setError('');
      setLoading(true);
      const data = await authService.forgotPassword(email.trim());
      if (data.success) {
        setSuccess(true);
        if (data.resetToken) {
          setGeneratedToken(data.resetToken);
          if (onSetResetToken) {
            onSetResetToken(data.resetToken);
          }
        }
      } else {
        setError(data.message || 'Failed to request reset token');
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

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-panel auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <KanbanSquare size={36} />
          </div>
          <h2 className="auth-title">Forgot Password</h2>
          <p className="auth-subtitle">
            {!success 
              ? "Enter your email address and we'll generate a reset token"
              : "A password reset token has been successfully generated"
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
            <div className="form-group" style={{ marginBottom: '2rem' }}>
              <label className="form-label" htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                className="input-field"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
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
                  <KeyRound size={18} />
                  <span>Request Reset Token</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="alert-banner success" style={{ 
              background: 'rgba(16, 185, 129, 0.1)', 
              color: '#10b981', 
              border: '1px solid rgba(16, 185, 129, 0.2)',
              padding: '0.75rem 1rem',
              borderRadius: '6px',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              <span>Reset token generated successfully!</span>
            </div>

            {generatedToken && (
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', 
                borderRadius: '8px', 
                padding: '1rem', 
                border: '1px solid rgba(255,255,255,0.1)' 
              }}>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', opacity: 0.8 }}>
                  Testing Reset Token (Development Mode):
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <code style={{ 
                    fontFamily: 'monospace', 
                    fontSize: '0.9rem', 
                    background: 'rgba(0,0,0,0.2)', 
                    padding: '0.3rem 0.6rem', 
                    borderRadius: '4px',
                    flexGrow: 1,
                    overflowX: 'auto',
                    whiteSpace: 'nowrap',
                    color: '#e5c07b'
                  }}>
                    {generatedToken}
                  </code>
                  <button 
                    onClick={handleCopy}
                    className="btn"
                    type="button"
                    style={{ 
                      padding: '0.5rem', 
                      background: 'rgba(255,255,255,0.08)',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '36px'
                    }}
                    title="Copy token"
                  >
                    {copied ? <Check size={16} style={{ color: '#10b981' }} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            )}

            <button 
              onClick={() => onNavigate('reset-password')} 
              className="btn btn-primary" 
              style={{ width: '100%' }}
            >
              Go to Reset Password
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

export default ForgotPassword;
