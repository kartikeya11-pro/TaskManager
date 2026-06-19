import React, { useState, useEffect, useRef } from 'react';
import { taskService } from '../services/taskService';
import DashboardStats from '../components/DashboardStats';
import TaskFilters from '../components/TaskFilters';
import TaskCard from '../components/TaskCard';
import { Plus, KanbanSquare, RefreshCw, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

const Dashboard = ({ onNavigate, onEditTask }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Filtering, Search, Sorting, Pagination States
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [order, setOrder] = useState('DESC');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalTasks: 0,
    totalPages: 1,
    currentPage: 1,
    limit: 6
  });

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to page 1 on new search
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  // Fetch tasks and statistics
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch Stats
      const statsData = await taskService.getStats();
      if (statsData.success) {
        setStats(statsData.stats);
      }

      // Fetch Tasks
      const tasksData = await taskService.getTasks({
        search: debouncedSearch,
        status: statusFilter,
        sortBy,
        order,
        page,
        limit: 6
      });

      if (tasksData.success) {
        setTasks(tasksData.tasks);
        setPagination(tasksData.pagination);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when filter options, search, or pagination changes
  useEffect(() => {
    fetchData();
  }, [debouncedSearch, statusFilter, sortBy, order, page]);

  // Toast auto-clear handler
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await taskService.updateTask(taskId, { status: newStatus });
      if (response.success) {
        setSuccessMsg(`Task marked as "${newStatus}"!`);
        fetchData(); // Refresh list and stats
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update task status');
    }
  };

  const handleDelete = async (taskId) => {
    try {
      const response = await taskService.deleteTask(taskId);
      if (response.success) {
        setSuccessMsg('Task deleted successfully!');
        // If current page is empty after deleting (except page 1), go back a page
        if (tasks.length === 1 && page > 1) {
          setPage(page - 1);
        } else {
          fetchData();
        }
      }
    } catch (err) {
      console.error(err);
      setError('Failed to delete task.');
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    for (let i = 1; i <= pagination.totalPages; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => setPage(i)}
          className={`pagination-page ${page === i ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }
    return buttons;
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track and manage your project deliverables</p>
        </div>
        <button 
          onClick={fetchData} 
          className="btn btn-secondary btn-icon" 
          title="Refresh Data"
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? 'spin' : ''} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
        </button>
      </div>

      {successMsg && (
        <div className="alert-banner success">
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="alert-banner error">
          <span>{error}</span>
        </div>
      )}

      {/* Stats Summary Widget */}
      <DashboardStats stats={stats} />

      <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>
        {/* Sidebar Controls */}
        <TaskFilters 
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          order={order}
          setOrder={setOrder}
          stats={stats}
        />

        {/* Task Grid & List Area */}
        <div>
          {loading ? (
            <div className="spinner-container">
              <div className="spinner" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="glass-panel empty-state">
              <Inbox size={48} className="empty-icon" />
              <h3 className="empty-title">No tasks found</h3>
              <p className="empty-text">
                {debouncedSearch || statusFilter 
                  ? "Try resetting your search query or filter selections."
                  : "Get started by creating your very first project task today!"}
              </p>
              {!debouncedSearch && !statusFilter && (
                <button 
                  onClick={() => onNavigate('add-task')} 
                  className="btn btn-primary"
                >
                  <Plus size={16} />
                  <span>Create Task</span>
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                    onEdit={onEditTask}
                  />
                ))}
              </div>

              {/* Pagination Controls */}
              {pagination.totalPages > 1 && (
                <div className="pagination-container">
                  <div className="pagination-info">
                    Showing tasks {((page - 1) * pagination.limit) + 1} to {Math.min(page * pagination.limit, pagination.totalTasks)} of {pagination.totalTasks}
                  </div>
                  <div className="pagination-controls">
                    <button
                      onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                      disabled={page === 1}
                      className="pagination-page"
                      title="Previous Page"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    
                    {renderPaginationButtons()}

                    <button
                      onClick={() => setPage((prev) => Math.min(prev + 1, pagination.totalPages))}
                      disabled={page === pagination.totalPages}
                      className="pagination-page"
                      title="Next Page"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
