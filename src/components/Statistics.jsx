import StatisticLine from './StatisticLine'

const Statistics = ({ open, inProgress, done, oldestOpen }) => {
  const total = open + inProgress + done

  if (total === 0) {
    return <p className="empty">No projects tracked yet. Add one above!</p>
  }

  const daysOld = oldestOpen
    ? Math.floor((Date.now() - new Date(oldestOpen.created)) / 86400000)
    : 0

  return (
    <div className="stats">
      <h2>Statistics</h2>
      <div className="stat-grid">
        <StatisticLine text="Open" value={open} type="open" />
        <StatisticLine text="In Progress" value={inProgress} type="progress" />
        <StatisticLine text="Done" value={done} type="done" />
        <StatisticLine text="Total" value={total} type="total" />
        <StatisticLine text="Finished" value={Math.round((done / total) * 100) + '%'} type="total" />
      </div>
      <p className="oldest">
        Oldest unfinished:{' '}
        <strong>{oldestOpen ? `${oldestOpen.name} (${daysOld === 0 ? 'today' : daysOld + 'd'})` : 'None, all done!'}</strong>
      </p>
    </div>
  )
}

export default Statistics
