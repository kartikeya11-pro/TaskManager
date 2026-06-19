import React, { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';
import { ArrowLeft, Plus, Save } from 'lucide-react';

const AddTask = ({ onNavigate, taskToEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const isEditMode = !!taskToEdit;

  useEffect(() => {
    if (isEditMode) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setStatus(taskToEdit.status || 'Pending');
    }
  }, [taskToEdit, isEditMode]);

  const validate = () => {
    const errors = {};
    if (!title.trim()) {
      errors.title = 'Task title is required';
    }
    if (!description.trim()) {
      errors.description = 'Task description is required';
    } else if (description.trim().length < 20) {
      errors.description = 'Description must be at least 20 characters long';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      status,
    };

    try {
      setLoading(true);
      setError('');
      
      let res;
      if (isEditMode) {
        res = await taskService.updateTask(taskToEdit.id, taskData);
      } else {
        res = await taskService.createTask(taskData);
      }

      if (res.success) {
        onNavigate('dashboard');
      } else {
        setError(res.message || 'Operation failed');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 
        'Failed to save task. Please verify server connection.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <a 
        href="#back" 
        className="back-btn" 
        onClick={(e) => {
          e.preventDefault();
          onNavigate('dashboard');
        }}
      >
        <ArrowLeft size={16} />
        <span>Back to Dashboard</span>
      </a>

      <div className="glass-panel form-card">
        <div className="form-header">
          <h2 className="form-title">
            {isEditMode ? 'Modify Task Details' : 'Create New Task'}
          </h2>
        </div>

        {error && (
          <div className="alert-banner error">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Task Title</label>
            <input
              id="title"
              type="text"
              className={`input-field ${validationErrors.title ? 'input-error' : ''}`}
              placeholder="e.g. Implement Login Page"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              maxLength={255}
              required
            />
            {validationErrors.title && (
              <p className="input-error-text">{validationErrors.title}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea
              id="description"
              rows="6"
              className={`input-field ${validationErrors.description ? 'input-error' : ''}`}
              placeholder="Describe the task objective in detail (minimum 20 characters)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              style={{ resize: 'vertical' }}
              required
            />
            {validationErrors.description && (
              <p className="input-error-text">{validationErrors.description}</p>
            )}
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', textAlign: 'right' }}>
              Characters: {description.trim().length} (min 20)
            </p>
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label" htmlFor="status">Task Status</label>
            <select
              id="status"
              className="input-field"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={loading}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              {isEditMode && <option value="Completed">Completed</option>}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('dashboard')}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <div className="spinner" style={{ width: '1.25rem', height: '1.25rem', borderWidth: '2px' }} />
              ) : isEditMode ? (
                <>
                  <Save size={16} />
                  <span>Save Changes</span>
                </>
              ) : (
                <>
                  <Plus size={16} />
                  <span>Create Task</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
