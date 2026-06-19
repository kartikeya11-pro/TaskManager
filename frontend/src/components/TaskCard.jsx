import React from 'react';
import { Trash2, CheckCircle2, PlayCircle, Edit3, Calendar } from 'lucide-react';

const TaskCard = ({ task, onStatusChange, onDelete, onEdit }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusClass = (status) => {
    return status.replace(' ', '-');
  };

  return (
    <div className={`glass-panel task-card ${getStatusClass(task.status)} animate-fade-in`}>
      <div>
        <div className="task-card-header">
          <h3 className="task-title" title={task.title}>{task.title}</h3>
          <span className={`task-badge ${getStatusClass(task.status)}`}>
            {task.status}
          </span>
        </div>
        <p className="task-desc">{task.description}</p>
      </div>

      <div className="task-card-footer">
        <div className="task-date" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Calendar size={12} />
          <span>{formatDate(task.created_at || task.createdAt)}</span>
        </div>

        <div className="task-actions">
          {task.status === 'Pending' && (
            <button
              onClick={() => onStatusChange(task.id, 'In Progress')}
              className="task-action-btn edit"
              title="Start Task"
            >
              <PlayCircle size={18} />
            </button>
          )}

          {task.status !== 'Completed' && (
            <button
              onClick={() => onStatusChange(task.id, 'Completed')}
              className="task-action-btn complete"
              title="Complete Task"
            >
              <CheckCircle2 size={18} />
            </button>
          )}

          <button
            onClick={() => onEdit(task)}
            className="task-action-btn edit"
            title="Edit Task"
          >
            <Edit3 size={18} />
          </button>

          <button
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
                onDelete(task.id);
              }
            }}
            className="task-action-btn delete"
            title="Delete Task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
