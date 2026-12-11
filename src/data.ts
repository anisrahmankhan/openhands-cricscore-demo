export type Batter = {
  name: string
  dismissal: string
  runs: number
  balls: number
  fours: number
  sixes: number
}

export type Bowler = {
  name: string
  overs: string
  maidens: number
  runs: number
  wickets: number
  economy: string
}

export type PartnershipBatter = {
  name: string
  runs: number
  balls: number
  onStrike: boolean
}

export type Partnership = {
  batters: PartnershipBatter[]
  runs: number
  balls: number
}

export const match = {
  competition: '2nd ODI · 2026',
  venue: 'Sawai Mansingh Stadium, Jaipur',
  date: 'DEC 08, 2026',
  innings: '1st INNINGS',
  battingTeam: 'India',
  battingCode: 'IND',
  bowlingTeam: 'Australia',
  bowlingCode: 'AUS',
  score: '185/4',
  extras: 15,
  overs: '18.2',
  runRate: '10.09',
  status: 'LIVE',
  toss: 'India won the toss and elected to bat',
}

export const batters: Batter[] = [
  { name: 'Rohit Sharma', dismissal: 'c Carey b Starc', runs: 65, balls: 38, fours: 7, sixes: 3 },
  { name: 'Virat Kohli', dismissal: 'not out', runs: 42, balls: 29, fours: 4, sixes: 1 },
  { name: 'Suryakumar Yadav', dismissal: 'c Smith b Cummins', runs: 28, balls: 15, fours: 2, sixes: 2 },
  { name: 'KL Rahul', dismissal: 'not out', runs: 35, balls: 20, fours: 3, sixes: 1 },
]

export const bowlers: Bowler[] = [
  { name: 'Mitchell Starc', overs: '4.0', maidens: 0, runs: 38, wickets: 1, economy: '9.50' },
  { name: 'Pat Cummins', overs: '4.0', maidens: 0, runs: 42, wickets: 1, economy: '10.50' },
  { name: 'Josh Hazlewood', overs: '3.0', maidens: 0, runs: 29, wickets: 1, economy: '9.67' },
]

export const recentBalls = ['1', '4', '0', 'W', '2', '6']

export const partnership: Partnership = {
  batters: [
    { name: 'Virat Kohli', runs: 42, balls: 29, onStrike: true },
    { name: 'KL Rahul', runs: 35, balls: 20, onStrike: false },
  ],
  runs: 77,
  balls: 49,
}
