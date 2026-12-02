import Button from './Button'

const daysAgo = (date) => Math.floor((Date.now() - new Date(date)) / 86400000)

const ProjectItem = ({ project, onStatus, onDelete }) => (
  <li className={`item item-${project.status}`}>
    <div className="item-info">
      <span className="item-name">{project.name}</span>
      <span className="item-age">added {daysAgo(project.created)} days ago</span>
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
