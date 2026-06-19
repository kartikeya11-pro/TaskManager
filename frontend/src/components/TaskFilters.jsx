import React from 'react';
import { Search, Calendar, SortAsc, SortDesc } from 'lucide-react';

const TaskFilters = ({ 
  search, 
  setSearch, 
  statusFilter, 
  setStatusFilter, 
  sortBy, 
  setSortBy, 
  order, 
  setOrder, 
  stats = { total: 0, pending: 0, inProgress: 0, completed: 0 } 
}) => {

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const statusOptions = [
    { label: 'All Tasks', value: '', count: stats.total },
    { label: 'Pending', value: 'Pending', count: stats.pending },
    { label: 'In Progress', value: 'In Progress', count: stats.inProgress || 0 },
    { label: 'Completed', value: 'Completed', count: stats.completed },
  ];

  const handleSortChange = (e) => {
    const val = e.target.value;
    if (val === 'newest') {
      setSortBy('created_at');
      setOrder('DESC');
    } else if (val === 'oldest') {
      setSortBy('created_at');
      setOrder('ASC');
    } else if (val === 'title-asc') {
      setSortBy('title');
      setOrder('ASC');
    } else if (val === 'title-desc') {
      setSortBy('title');
      setOrder('DESC');
    }
  };

  return (
    <aside className="glass-panel filter-panel animate-fade-in">
      <div>
        <h3 className="filter-title">Search</h3>
        <div className="search-wrapper">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={search}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
      </div>

      <div>
        <h4 className="filter-group-title">Filter by Status</h4>
        <div className="filter-options">
          {statusOptions.map((opt) => (
            <button
              key={opt.label}
              onClick={() => setStatusFilter(opt.value)}
              className={`filter-btn ${statusFilter === opt.value ? 'active' : ''}`}
            >
              <span>{opt.label}</span>
              <span className="filter-count">{opt.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="filter-group-title">Sort Options</h4>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <select 
            value={`${sortBy}-${order.toLowerCase()}`}
            onChange={handleSortChange}
            className="input-field"
            style={{ fontSize: '0.85rem', padding: '0.6rem 0.85rem' }}
          >
            <option value="created_at-desc">Created Date (Newest)</option>
            <option value="created_at-asc">Created Date (Oldest)</option>
            <option value="title-asc">Title (A to Z)</option>
            <option value="title-desc">Title (Z to A)</option>
          </select>
        </div>
      </div>
    </aside>
  );
};

export default TaskFilters;
