import { batters, bowlers, match, partnership, recentBalls } from './data'
import RunShareChart from './RunShareChart'

function describeBall(ball: string) {
  if (ball === 'W') return 'Wicket'
  if (ball === '4') return 'Boundary, four runs'
  if (ball === '6') return 'Boundary, six runs'
  if (ball === '0') return 'No run'
  return `${ball} run${ball === '1' ? '' : 's'}`
}

function App() {
  const partnershipRunRate = ((partnership.runs / partnership.balls) * 6).toFixed(2)

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="CricScore home">
          <span className="brand-mark">C</span>
          <span>cric<span className="brand-light">score</span></span>
        </a>
        <span className="topbar-label">MATCH CENTRE</span>
      </header>

      <section className="match-heading" id="top">
        <div>
          <p className="eyebrow">{match.competition}</p>
          <h1>{match.battingTeam} <span className="versus">vs</span> {match.bowlingTeam}</h1>
          <p className="venue">{match.venue} <span>·</span> {match.date}</p>
        </div>
        <div className="live-pill"><span className="live-dot" /> {match.status}</div>
      </section>

      <section className="score-panel" aria-label="Current match score">
        <div className="score-main">
          <div className="team-label"><span className="flag india-flag"><i /><i /><i /></span> {match.battingTeam.toUpperCase()}</div>
          <div className="score-line">
            <strong>{match.score}</strong>
            <span className="innings-tag">{match.innings}</span>
          </div>
          <div className="score-meta">
            <span>{match.overs} <small>OVERS</small></span>
            <span>{match.runRate} <small>RUN RATE</small></span>
          </div>
        </div>
        <div className="score-divider" />
        <div className="opposition">
          <div className="team-label"><span className="flag australia-flag"><i /><i /></span> {match.bowlingTeam.toUpperCase()}</div>
          <p className="yet-to-bat">Yet to bat</p>
          <p className="toss-note">{match.toss}</p>
        </div>
      </section>

      <section className="snapshot-panel" aria-label="Match snapshot">
        <div className="snapshot-heading">
          <div>
            <p className="eyebrow">MATCH SNAPSHOT</p>
            <h2>Current situation</h2>
          </div>
          <span className="snapshot-status">{match.status}</span>
        </div>
        <dl className="snapshot-stats">
          <div className="snapshot-stat snapshot-score">
            <dt>Score</dt>
            <dd>{match.score}</dd>
          </div>
          <div className="snapshot-stat">
            <dt>Overs</dt>
            <dd>{match.overs}</dd>
          </div>
          <div className="snapshot-stat">
            <dt>Run rate</dt>
            <dd>{match.runRate}</dd>
          </div>
          <div className="snapshot-stat">
            <dt>Partnership</dt>
            <dd>{partnership.runs}<span> runs · {partnership.balls} balls</span></dd>
          </div>
        </dl>
        <div className="snapshot-deliveries">
          <p className="snapshot-label">Recent deliveries</p>
          <ul className="snapshot-balls">
            {recentBalls.map((ball, index) => (
              <li
                key={`snapshot-${ball}-${index}`}
                className={`ball ${ball === 'W' ? 'wicket' : ball === '4' || ball === '6' ? 'boundary' : ''}`}
              >
                <span aria-hidden="true">{ball}</span>
                <span className="sr-only">{describeBall(ball)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-grid">
        <article className="card batting-card">
          <div className="card-heading">
            <div><p className="eyebrow">INDIA INNINGS</p><h2>Batting</h2></div>
            <span className="card-count">4 BATTERS</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th className="player-col">Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                {batters.map((batter) => (
                  <tr key={batter.name}>
                    <td className="player-name"><strong>{batter.name}</strong><span>{batter.dismissal}</span></td>
                    <td className="number-cell runs-cell">{batter.runs}</td>
                    <td className="number-cell">{batter.balls}</td>
                    <td className="number-cell">{batter.fours}</td>
                    <td className="number-cell">{batter.sixes}</td>
                    <td className="number-cell">{((batter.runs / batter.balls) * 100).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="innings-footer"><span>EXTRAS</span><strong>{match.extras}</strong><span className="footer-detail">(b 2, lb 3, w 10)</span><span className="total-label">TOTAL</span><strong>185/4</strong></div>
        </article>

        <article className="card bowling-card">
          <div className="card-heading">
            <div><p className="eyebrow">AUSTRALIA</p><h2>Bowling</h2></div>
            <span className="card-count">TOP FIGURES</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th className="player-col">Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>ECON</th></tr></thead>
              <tbody>
                {bowlers.map((bowler) => (
                  <tr key={bowler.name}>
                    <td className="player-name"><strong>{bowler.name}</strong></td>
                    <td className="number-cell">{bowler.overs}</td>
                    <td className="number-cell">{bowler.maidens}</td>
                    <td className="number-cell">{bowler.runs}</td>
                    <td className="number-cell wickets-cell">{bowler.wickets}</td>
                    <td className="number-cell">{bowler.economy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bowling-note"><span className="note-icon">i</span> Australia need wickets to slow India's scoring rate.</div>
        </article>

        <article className="card partnership-card">
          <div className="card-heading">
            <div><p className="eyebrow">CURRENT PARTNERSHIP</p><h2>Batting together</h2></div>
            <span className="card-count">UNBROKEN</span>
          </div>
          <div className="partnership-batters">
            {partnership.batters.map((batter) => (
              <div className="partnership-batter" key={batter.name}>
                <div className="partnership-name">
                  <strong>{batter.name}</strong>
                  <span className={batter.onStrike ? 'on-strike' : ''}>{batter.onStrike ? 'On strike' : 'Non-striker'}</span>
                </div>
                <div className="partnership-score">
                  <strong>{batter.runs}</strong>
                  <span>{batter.balls} balls</span>
                </div>
              </div>
            ))}
          </div>
          <div className="partnership-stats">
            <div><span>PARTNERSHIP</span><strong>{partnership.runs}</strong></div>
            <div><span>BALLS</span><strong>{partnership.balls}</strong></div>
            <div><span>RUN RATE</span><strong>{partnershipRunRate}</strong></div>
          </div>
        </article>

        <RunShareChart />
      </section>

      <section className="card recent-card">
        <div className="recent-title"><div><p className="eyebrow">THE LAST OVER</p><h2>Recent balls</h2></div><span className="over-label">OVER 19</span></div>
        <div className="balls-row">
          {recentBalls.map((ball, index) => <span key={`${ball}-${index}`} className={`ball ${ball === 'W' ? 'wicket' : ball === '4' || ball === '6' ? 'boundary' : ''}`}>{ball}</span>)}
          <span className="over-total">14 RUNS</span>
        </div>
      </section>

      <footer className="footer"><span>CRICSCORE</span><span>Demo scorecard · Sample match data</span></footer>
    </main>
  )
}

export default App
