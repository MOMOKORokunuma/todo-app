import { useEffect, useState } from 'react'
import TaskCard from './components/TaskCard'
import TaskFilters from './components/TaskFilters'
import TaskForm from './components/TaskForm'
import './App.css'
const initialTasks = [
  {
    id: 1,
    title: 'UIデザインを確認する',
    assignee: 'Momoko',
    team: 'Design',
    project: 'Todo App',
    memo: '仕様を確認',
    date: '2026-04-01',
    completed: false,
    flagged: true,
  },
  {
    id: 2,
    title: '入力フォームを設計する',
    assignee: 'Momoko',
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
    assignee: 'Momoko',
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
    if (statusFilter === 'active') {
      return !task.completed
    }

    if (statusFilter === 'completed') {
      return task.completed
    }

    return true
  })

  return (
    <main className="app">
      <section className="task-area">
        <nav className="task-tabs" aria-label="Task view">
          <button className="task-tab task-tab--active">
            My Task
          </button>

          <button className="task-tab">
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