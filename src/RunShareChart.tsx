import { batters, match } from './data'

const BAR_COLORS = ['#e9a23b', '#315e9a', '#26945b', '#14243b']
const EXTRAS_COLOR = '#9aa5b4'

function RunShareChart() {
  const batterRuns = batters.reduce((total, batter) => total + batter.runs, 0)
  const totalRuns = batterRuns + match.extras
  const shares = [
    ...batters.map((batter, index) => ({
      name: batter.name,
      runs: batter.runs,
      percentage: (batter.runs / totalRuns) * 100,
      color: BAR_COLORS[index % BAR_COLORS.length],
    })),
    {
      name: 'Extras',
      runs: match.extras,
      percentage: (match.extras / totalRuns) * 100,
      color: EXTRAS_COLOR,
    },
  ]

  return (
    <article className="card run-share-card">
      <div className="card-heading">
        <div><p className="eyebrow">RUN DISTRIBUTION</p><h2>Runs by batter</h2></div>
        <span className="card-count">SHARE OF {totalRuns}</span>
      </div>
      <ul className="run-share-chart">
        {shares.map((share) => (
          <li key={share.name} className={share.name === 'Extras' ? 'run-share-extra' : undefined}>
            <div className="run-share-label">
              <strong>{share.name}</strong>
              <span>{share.runs} runs · {share.percentage.toFixed(1)}%</span>
            </div>
            <div
              className="run-share-track"
              role="img"
              aria-label={`${share.name} scored ${share.runs} runs, ${share.percentage.toFixed(1)} percent of ${totalRuns}`}
            >
              <span className="run-share-bar" style={{ width: `${share.percentage}%`, background: share.color }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="run-share-note">Each bar shows a batter's share of India's {totalRuns} total. Extras are shown separately.</p>
    </article>
  )
}

export default RunShareChart
