import Button from './Button'
import ProjectItem from './ProjectItem'

const ProjectList = ({ projects, filter, onFilter, sort, onSort, onStatus, onDelete }) => (
  <div className="list">
    <div className="filters">
      <Button handleClick={() => onFilter('all')} text="All" type="filter" active={filter === 'all'} />
      <Button handleClick={() => onFilter('open')} text="Open" type="filter" active={filter === 'open'} />
      <Button handleClick={() => onFilter('progress')} text="In Progress" type="filter" active={filter === 'progress'} />
      <Button handleClick={() => onFilter('done')} text="Done" type="filter" active={filter === 'done'} />
      <Button
        handleClick={onSort}
        text={sort === 'newest' ? 'Newest first' : 'Oldest first'}
        type="sort"
      />
    </div>
    <ul className="items">
      {projects.map((p) => (
        <ProjectItem key={p.id} project={p} onStatus={onStatus} onDelete={onDelete} />
      ))}
    </ul>
  </div>
)

export default ProjectList
