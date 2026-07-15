function TaskFilters({ statusFilter, onStatusChange }) {
    return (
      <div className="task-filters">
        <div className="status-filters">
          <button
            className={
              statusFilter === 'all'
                ? 'status-filter status-filter--active'
                : 'status-filter'
            }
            onClick={() => onStatusChange('all')}
          >
            All
          </button>
  
          <button
            className={
              statusFilter === 'active'
                ? 'status-filter status-filter--active'
                : 'status-filter'
            }
            onClick={() => onStatusChange('active')}
          >
            Active
          </button>
  
          <button
            className={
              statusFilter === 'completed'
                ? 'status-filter status-filter--active'
                : 'status-filter'
            }
            onClick={() => onStatusChange('completed')}
          >
            Completed
          </button>
        </div>
  
        <select className="select-filter" defaultValue="">
          <option value="" disabled>
            Assignee
          </option>
          <option value="momoko">Momoko</option>
        </select>
  
        <select className="select-filter" defaultValue="">
          <option value="" disabled>
            Team
          </option>
          <option value="design">Design</option>
        </select>
  
        <select className="select-filter" defaultValue="">
          <option value="" disabled>
            Project
          </option>
          <option value="todo-app">Todo App</option>
        </select>
      </div>
    )
  }
  
  export default TaskFilters