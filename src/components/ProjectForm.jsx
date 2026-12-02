import { useState } from 'react'

const ProjectForm = ({ onAdd }) => {
  const [name, setName] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (name.trim() === '') return
    onAdd(name.trim())
    setName('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New project or issue..."
      />
      <button type="submit" className="btn btn-add">Add</button>
    </form>
  )
}

export default ProjectForm
