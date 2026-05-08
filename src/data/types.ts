export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  color: string;
  points: number;
  played: number;
  won: number;
  lost: number;
  nrr: number;
}

export interface Player {
  id: string;
  name: string;
  teamId: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper';
  image: string;
  stats: {
    matches: number;
    runs?: number;
    wickets?: number;
    average?: number;
    strikeRate?: number;
  };
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  date: string;
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: string;
  scores?: {
    home: { runs: number; wickets: number; overs: number };
    away: { runs: number; wickets: number; overs: number };
  };
  currentInnings?: 1 | 2;
}

export interface CommentaryBall {
  id: string;
  over: number;
  ball: number;
  bowler: string;
  batsman: string;
  runs: number;
  isExtra: boolean;
  extraType?: 'wide' | 'no-ball' | 'leg-bye' | 'bye';
  isWicket: boolean;
  wicketType?: string;
  description: string;
}
