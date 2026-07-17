import { useEffect, useState } from 'react'
import TaskCard from './components/TaskCard'
import TaskFilters from './components/TaskFilters'
import TaskForm from './components/TaskForm'
import './App.css'
const initialTasks = [
  {
    id: 1,
    title: 'タスクの内容',
    assignee: 'my name',
    team: 'Design',
    project: 'Todo App',
    memo: 'ここにメモ書きができます',
    date: '2026-04-01',
    completed: false,
    flagged: true,
  },
  {
    id: 2,
    title: 'UIレビュー',
    assignee: 'team member-A',
    team: 'Design',
    project: 'Todo App',
    memo: '必要項目を整理',
    date: '2026-04-03',
    completed: false,
    flagged: false,
  },
  {
    id: 3,
    title: 'FlutterFlow版と比較する',
    assignee: 'my name',
    team: 'Design',
    project: 'Todo App',
    memo: '余白と配置を確認',
    date: '2026-04-05',
    completed: true,
    flagged: false,
  },
]
function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')
  
    if (savedTasks) {
      return JSON.parse(savedTasks)
    }
  
    return initialTasks
  })
  useEffect(() => {
    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
    )
  }, [tasks])
  const [statusFilter, setStatusFilter] = useState('all')
  const [taskView, setTaskView] = useState('my')
  const [editingTask, setEditingTask] = useState(null)

  function toggleTaskCompleted(taskId) {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function addTask(newTask) {
    setTasks((currentTasks) => [
      ...currentTasks,
      newTask,
    ])
  }
  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    )
  }

  function updateTask(updatedTask) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    )
  
    setEditingTask(null)
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesTaskView =
      taskView === 'my'
        ? task.assignee === 'my name'
        : true
  
    const matchesStatus =
      statusFilter === 'active'
        ? !task.completed
        : statusFilter === 'completed'
          ? task.completed
          : true
  
    return matchesTaskView && matchesStatus
  })

  return (
    <main className="app">
      <section className="task-area">
      <nav className="task-tabs" aria-label="Task view">
        <button
          className={
            taskView === 'my'
             ? 'task-tab task-tab--active'
             : 'task-tab'
           }
          type="button"
          onClick={() => setTaskView('my')}
          >
          My Task
         </button>

         <button
          className={
            taskView === 'team'
             ? 'task-tab task-tab--active'
              : 'task-tab'
           }
    type="button"
    onClick={() => setTaskView('team')}
  >
    Team Task
  </button>
</nav>

        <TaskFilters
         statusFilter={statusFilter}
         onStatusChange={setStatusFilter}
        />

        <div className="task-list">
        {filteredTasks.map((task) => (
           <TaskCard
             key={task.id}
             task={task}
             onToggle={toggleTaskCompleted}
             onDelete={deleteTask}
             onEdit={setEditingTask}
             />
         ))}
        </div>
        
      </section>

      <aside className="task-form-panel">
      <TaskForm
       onAddTask={addTask}
       editingTask={editingTask}
       onUpdateTask={updateTask}
      />
      </aside>

    </main>
  )
}

export default App