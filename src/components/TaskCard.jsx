function TaskCard({
    task,
    onToggle,
    onDelete,
    onEdit,
  }) {
    return (
      <article className="task-card">
        <input
          className="task-checkbox"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`${task.title}の完了状態を切り替える`}
        />
  
        <div className="task-content">
          <h2 className="task-title">
            {task.title}
          </h2>
  
          <div className="task-meta">
            <span>{task.assignee}</span>
            <span>{task.team}</span>
            <span>{task.project}</span>
            <span>{task.memo}</span>
          </div>
        </div>
  
        <time className="task-date" dateTime={task.date}>
          {task.date}
        </time>
  
        <span className="task-flag" aria-hidden="true">
          {task.flagged ? '⚑' : ''}
        </span>

        <button
         className="edit-task-button"
         type="button"
         onClick={() => onEdit(task)}
         aria-label={`${task.title}を編集する`}
        >
          Edit
        </button>

        <button
         className="delete-task-button"
         type="button"
         onClick={() => onDelete(task.id)}
         aria-label={`${task.title}を削除する`}
        >
          ×
        </button>
      </article>
    )
  }
  
  export default TaskCard