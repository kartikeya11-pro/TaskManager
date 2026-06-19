import React from 'react';
import { LogOut, Plus, KanbanSquare } from 'lucide-react';
import { authService } from '../services/authService';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ user, onNavigate, onLogout }) => {
  const handleLogout = () => {
    authService.logout();
    onLogout();
  };

  return (
    <header className="navbar">
      <div className="navbar-content">
        <div 
          className="navbar-brand" 
          style={{ cursor: 'pointer' }}
          onClick={() => user && onNavigate('dashboard')}
        >
          <KanbanSquare size={24} style={{ color: 'var(--color-primary)' }} />
          <span>ProjectPortal</span>
        </div>

        <div className="navbar-right">
          <ThemeToggle />

          {user && (
            <>
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate('add-task')}
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
              >
                <Plus size={16} />
                <span>New Task</span>
              </button>

              <div className="user-badge">
                <div className="avatar">
                  {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                </div>
                <span style={{ display: 'none', md: 'inline' }}>
                  {user.username}
                </span>
              </div>

              <button 
                onClick={handleLogout}
                className="task-action-btn delete"
                title="Log Out"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <LogOut size={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
