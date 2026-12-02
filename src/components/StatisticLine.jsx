const StatisticLine = ({ text, value, type }) => (
  <div className={`stat stat-${type}`}>
    <span className="stat-value">{value}</span>
    <span className="stat-label">{text}</span>
  </div>
)

export default StatisticLine
