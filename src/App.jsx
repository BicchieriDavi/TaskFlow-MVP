import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import initialData from './data/initialData.json'
import AppLayout from './components/AppLayout'
import FeedbackToast from './components/FeedbackToast'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import TaskDetails from './pages/TaskDetails'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import NotFound from './pages/NotFound'

export default function App () {
  const [tasks, setTasks] = useState(initialData.tasks)
  const [projects, setProjects] = useState(initialData.projects)
  const [profileName, setProfileName] = useState('')
  const [toast, setToast] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.state?.message) {
      setToast({ message: location.state.message, type: 'success' })
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location, navigate])

  const notify = (message, type = 'success') => setToast({ message, type })
  const closeToast = () => setToast(null)

  function addTask (task) {
    setTasks((current) => [{ ...task, id: Math.max(0, ...current.map((item) => item.id)) + 1 }, ...current])
    notify('Tarefa criada com sucesso!')
  }

  function addProject (project) {
    setProjects((current) => [{ ...project, id: Math.max(0, ...current.map((item) => item.id)) + 1 }, ...current])
    notify('Projeto criado com sucesso!')
  }

  function updateTask (id, updates) {
    setTasks((current) => current.map((task) => task.id === Number(id) ? { ...task, ...updates } : task))
    notify('Tarefa atualizada com sucesso!')
  }

  function deleteTask (id) {
    setTasks((current) => current.filter((task) => task.id !== Number(id)))
    notify('Tarefa excluída.')
  }

  return (
    <>
      <Routes>
        <Route element={<AppLayout profileName={profileName} onProfileChange={setProfileName} tasks={tasks} />}>
          <Route path='/' element={<Dashboard tasks={tasks} projects={projects} profileName={profileName} />} />
          <Route path='/tarefas' element={<Tasks tasks={tasks} projects={projects} onAdd={addTask} onDelete={deleteTask} profileName={profileName} />} />
          <Route path='/tarefas/:id' element={<TaskDetails tasks={tasks} projects={projects} onUpdate={updateTask} onDelete={deleteTask} />} />
          <Route path='/projetos' element={<Projects projects={projects} tasks={tasks} onAdd={addProject} />} />
          <Route path='/projetos/:id' element={<ProjectDetails projects={projects} tasks={tasks} />} />
          <Route path='*' element={<NotFound />} />
        </Route>
        <Route path='/inicio' element={<Navigate to='/' replace />} />
      </Routes>
      <FeedbackToast toast={toast} onClose={closeToast} />
    </>
  )
}
