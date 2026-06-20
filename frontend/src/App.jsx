import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { authService } from './services/authService';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login'); // login, register, dashboard, add-task, edit-task, forgot-password, reset-password
  const [resetToken, setResetToken] = useState('');
  const [selectedTaskForEdit, setSelectedTaskForEdit] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Check auth status on load
  useEffect(() => {
    const checkAuth = () => {
      const currentUser = authService.getCurrentUser();
      const token = authService.getToken();

      if (currentUser && token) {
        setUser(currentUser);
        setPage('dashboard');
      } else {
        setUser(null);
        setPage('login');
      }
      setInitializing(false);
    };

    checkAuth();

    // Listen for global logout events (from API interceptor)
    const handleLogoutEvent = () => {
      setUser(null);
      setPage('login');
      setSelectedTaskForEdit(null);
    };

    window.addEventListener('auth-logout', handleLogoutEvent);
    return () => {
      window.removeEventListener('auth-logout', handleLogoutEvent);
    };
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setPage('dashboard');
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
    setPage('dashboard');
  };

  const handleLogoutSuccess = () => {
    setUser(null);
    setPage('login');
    setSelectedTaskForEdit(null);
  };

  const handleNavigate = (targetPage) => {
    if (targetPage === 'add-task') {
      setSelectedTaskForEdit(null);
    }
    setPage(targetPage);
  };

  const handleEditTaskTrigger = (task) => {
    setSelectedTaskForEdit(task);
    setPage('edit-task');
  };

  if (initializing) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div className="spinner" />
      </div>
    );
  }

  // Define views based on auth state and current page
  const renderMainContent = () => {
    if (!user) {
      if (page === 'register') {
        return (
          <Register 
            onRegisterSuccess={handleRegisterSuccess} 
            onNavigate={handleNavigate} 
          />
        );
      }
      if (page === 'forgot-password') {
        return (
          <ForgotPassword 
            onNavigate={handleNavigate} 
            onSetResetToken={setResetToken}
          />
        );
      }
      if (page === 'reset-password') {
        return (
          <ResetPassword 
            onNavigate={handleNavigate} 
            defaultToken={resetToken}
          />
        );
      }
      return (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigate={handleNavigate} 
        />
      );
    }

    switch (page) {
      case 'dashboard':
        return (
          <Dashboard 
            onNavigate={handleNavigate} 
            onEditTask={handleEditTaskTrigger} 
          />
        );
      case 'add-task':
        return (
          <AddTask 
            onNavigate={handleNavigate} 
            taskToEdit={null}
          />
        );
      case 'edit-task':
        return (
          <AddTask 
            onNavigate={handleNavigate} 
            taskToEdit={selectedTaskForEdit}
          />
        );
      default:
        return (
          <Dashboard 
            onNavigate={handleNavigate} 
            onEditTask={handleEditTaskTrigger} 
          />
        );
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        user={user} 
        onNavigate={handleNavigate} 
        onLogout={handleLogoutSuccess} 
      />
      <main className="content-wrapper">
        {renderMainContent()}
      </main>
    </div>
  );
}

export default App;
