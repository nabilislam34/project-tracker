import Button from './Button'

const ageLabel = (date) => {
  const days = Math.floor((Date.now() - new Date(date)) / 86400000)
  if (days === 0) return 'today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}

const ProjectItem = ({ project, onStatus, onDelete }) => (
  <li className={`item item-${project.status}`}>
    <div className="item-info">
      <span className="item-name">{project.name}</span>
      <span className="item-age">{ageLabel(project.created)}</span>
    </div>
    <div className="item-buttons">
      <Button handleClick={() => onStatus(project.id, 'open')} text="Open" type="open" active={project.status === 'open'} />
      <Button handleClick={() => onStatus(project.id, 'progress')} text="In Progress" type="progress" active={project.status === 'progress'} />
      <Button handleClick={() => onStatus(project.id, 'done')} text="Done" type="done" active={project.status === 'done'} />
      <Button handleClick={() => onDelete(project.id)} text="X" type="delete" />
    </div>
  </li>
)

export default ProjectItem
