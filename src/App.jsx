import { useState, useEffect } from 'react'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import Statistics from './components/Statistics'

const STORAGE_KEY = 'project-tracker-items'

const loadProjects = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

const App = () => {
  const [projects, setProjects] = useState(loadProjects)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
    } catch {
      // storage blocked, app still works for this visit
    }
  }, [projects])

  const addProject = (name) => {
    const newProject = {
      id: Date.now(),
      name,
      status: 'open',
      created: new Date().toISOString(),
    }
    setProjects([newProject, ...projects])
  }

  const changeStatus = (id, status) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, status } : p)))
  }

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id))
  }

  const open = projects.filter((p) => p.status === 'open').length
  const inProgress = projects.filter((p) => p.status === 'progress').length
  const done = projects.filter((p) => p.status === 'done').length

  const oldestOpen = projects
    .filter((p) => p.status !== 'done')
    .sort((a, b) => new Date(a.created) - new Date(b.created))[0]

  const shown = filter === 'all' ? projects : projects.filter((p) => p.status === filter)

  return (
    <div className="app">
      <h1>Project Tracker</h1>
      <p className="subtitle">Keep track of every project you have left open.</p>

      <ProjectForm onAdd={addProject} />

      <Statistics open={open} inProgress={inProgress} done={done} oldestOpen={oldestOpen} />

      <ProjectList
        projects={shown}
        filter={filter}
        onFilter={setFilter}
        onStatus={changeStatus}
        onDelete={deleteProject}
      />
    </div>
  )
}

export default App
