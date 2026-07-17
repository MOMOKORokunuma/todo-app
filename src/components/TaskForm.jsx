import { useEffect, useState } from 'react'

function TaskForm({
    onAddTask,
    editingTask,
    onUpdateTask,
  }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [assignee, setAssignee] = useState('')
  const [team, setTeam] = useState('')
  const [project, setProject] = useState('')
  const [memo, setMemo] = useState('')

   useEffect(() => {

     if (!editingTask) {
      return
     }
  
    setTitle(editingTask.title)
    setDate(editingTask.date)
    setAssignee(editingTask.assignee)
    setTeam(editingTask.team)
    setProject(editingTask.project)
    setMemo(editingTask.memo)
    }, [editingTask])

  const canSubmit = title.trim() !== '' && date !== ''

  function handleSubmit(event) {
    event.preventDefault()
  
    if (!canSubmit) {
      return
    }
  
    const taskData = {
      id: editingTask?.id ?? Date.now(),
      title: title.trim(),
      assignee,
      team,
      project,
      memo: memo.trim(),
      date,
      completed: editingTask?.completed ?? false,
      flagged: editingTask?.flagged ?? false,
    }
  
    if (editingTask) {
      onUpdateTask(taskData)
    } else {
      onAddTask(taskData)
    }
  
    setTitle('')
    setDate('')
    setAssignee('')
    setTeam('')
    setProject('')
    setMemo('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
        <p className="form-required-note">
         <span aria-hidden="true">*</span>
         TitleとDateは必須です
        </p>

      <textarea
        className="form-textarea"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="タスクを入力 *"
        aria-label="タスク名"
      />

      <label className="form-field">
       <span>
         Date <span aria-hidden="true">*</span>
       </span>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </label>

      <label className="form-field">
        <span>Assignee</span>
        <select
         value={assignee}
         onChange={(event) => setAssignee(event.target.value)}
        >
        <option value="">select...</option>
        <option value="my name">my name</option>
        <option value="team member-A">team member-A</option>
        </select>
        
      </label>

      <label className="form-field">
        <span>Team</span>
        <select
          value={team}
          onChange={(event) => setTeam(event.target.value)}
        >
          <option value="">select...</option>
          <option value="Design">Design</option>
          <option value="SNS">SNS</option>
        </select>
      </label>

      <label className="form-field">
        <span>Project</span>
        <select
          value={project}
          onChange={(event) => setProject(event.target.value)}
        >
          <option value="">select...</option>
          <option value="Todo App">Todo App</option>
        </select>
      </label>

      <label className="form-field">
        <span>Memo</span>
        <textarea
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
      </label>

      <button
         className="add-task-button"
          type="submit"
          disabled={!canSubmit}
       >
        <span aria-hidden="true">
         {editingTask ? '✓' : '＋'}
        </span>

        {editingTask ? 'Save Task' : 'Add Task'}
      </button>
    </form>
  )
}

export default TaskForm