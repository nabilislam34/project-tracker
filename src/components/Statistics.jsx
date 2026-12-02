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
      <table>
        <tbody>
          <StatisticLine text="Open" value={open} />
          <StatisticLine text="In Progress" value={inProgress} />
          <StatisticLine text="Done" value={done} />
          <StatisticLine text="Total" value={total} />
          <StatisticLine text="Finished" value={((done / total) * 100).toFixed(1) + ' %'} />
          <StatisticLine
            text="Oldest unfinished"
            value={oldestOpen ? `${oldestOpen.name} (${daysOld} days)` : 'None, all done!'}
          />
        </tbody>
      </table>
    </div>
  )
}

export default Statistics
