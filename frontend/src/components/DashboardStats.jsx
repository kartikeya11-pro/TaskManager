import React from 'react';
import { ClipboardList, Clock, Play, CheckCircle2 } from 'lucide-react';

const DashboardStats = ({ stats = { total: 0, pending: 0, inProgress: 0, completed: 0 } }) => {
  return (
    <div className="stats-row animate-fade-in">
      <div className="glass-panel stat-card total">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">Total Tasks</span>
          <ClipboardList size={20} style={{ color: 'var(--color-primary)' }} />
        </div>
        <div className="stat-val">{stats.total}</div>
      </div>

      <div className="glass-panel stat-card pending">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">Pending</span>
          <Clock size={20} style={{ color: 'var(--status-pending)' }} />
        </div>
        <div className="stat-val">{stats.pending}</div>
      </div>

      <div className="glass-panel stat-card progress">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">In Progress</span>
          <Play size={20} style={{ color: 'var(--status-progress)' }} />
        </div>
        <div className="stat-val">{stats.inProgress || 0}</div>
      </div>

      <div className="glass-panel stat-card completed">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">Completed</span>
          <CheckCircle2 size={20} style={{ color: 'var(--status-completed)' }} />
        </div>
        <div className="stat-val">{stats.completed}</div>
      </div>
    </div>
  );
};

export default DashboardStats;
