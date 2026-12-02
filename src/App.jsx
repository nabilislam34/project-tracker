import { useState, useEffect } from 'react'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import Statistics from './components/Statistics'
import CityBackground from './components/CityBackground'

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
  const [sort, setSort] = useState('newest')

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

  const toggleSort = () => setSort(sort === 'newest' ? 'oldest' : 'newest')

  const shown = (filter === 'all' ? projects : projects.filter((p) => p.status === filter))
    .slice()
    .sort((a, b) =>
      sort === 'newest'
        ? new Date(b.created) - new Date(a.created)
        : new Date(a.created) - new Date(b.created)
    )

  return (
    <>
    <CityBackground />
    <div className="app">
      <div className="side">
        <h1>Project Tracker</h1>
        <p className="subtitle">Keep track of every project you have left open.</p>
        <ProjectForm onAdd={addProject} />
        <Statistics open={open} inProgress={inProgress} done={done} oldestOpen={oldestOpen} />
      </div>

      <ProjectList
        projects={shown}
        filter={filter}
        onFilter={setFilter}
        sort={sort}
        onSort={toggleSort}
        onStatus={changeStatus}
        onDelete={deleteProject}
      />
    </div>
    </>
  )
}

export default App
