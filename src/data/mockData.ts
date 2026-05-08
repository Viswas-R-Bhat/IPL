import { Team, Match } from './types';

export const TEAMS: Team[] = [
  { id: 'csk', name: 'Chennai Super Kings', shortName: 'CSK', logo: '/logos/csk.png', color: '#FFFF00', points: 14, played: 10, won: 7, lost: 3, nrr: 0.521 },
  { id: 'mi', name: 'Mumbai Indians', shortName: 'MI', logo: '/logos/mi.png', color: '#004BA0', points: 12, played: 10, won: 6, lost: 4, nrr: 0.210 },
  { id: 'rcb', name: 'Royal Challengers Bengaluru', shortName: 'RCB', logo: '/logos/rcb.png', color: '#EC1C24', points: 10, played: 10, won: 5, lost: 5, nrr: -0.120 },
  { id: 'kkr', name: 'Kolkata Knight Riders', shortName: 'KKR', logo: '/logos/kkr.png', color: '#3A225D', points: 16, played: 10, won: 8, lost: 2, nrr: 1.100 },
  { id: 'rr', name: 'Rajasthan Royals', shortName: 'RR', logo: '/logos/rr.png', color: '#EA1A85', points: 16, played: 10, won: 8, lost: 2, nrr: 0.450 },
  { id: 'dc', name: 'Delhi Capitals', shortName: 'DC', logo: '/logos/dc.png', color: '#00008B', points: 10, played: 11, won: 5, lost: 6, nrr: -0.350 },
  { id: 'gt', name: 'Gujarat Titans', shortName: 'GT', logo: '/logos/gt.png', color: '#1B2133', points: 8, played: 11, won: 4, lost: 7, nrr: -0.820 },
  { id: 'lsg', name: 'Lucknow Super Giants', shortName: 'LSG', logo: '/logos/lsg.png', color: '#0057E7', points: 12, played: 11, won: 6, lost: 5, nrr: -0.110 },
  { id: 'pbks', name: 'Punjab Kings', shortName: 'PBKS', logo: '/logos/pbks.png', color: '#ED1B24', points: 8, played: 10, won: 4, lost: 6, nrr: -0.220 },
  { id: 'srh', name: 'Sunrisers Hyderabad', shortName: 'SRH', logo: '/logos/srh.png', color: '#F26522', points: 12, played: 10, won: 6, lost: 4, nrr: 0.380 },
];

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    homeTeamId: 'kkr',
    awayTeamId: 'mi',
    date: new Date().toISOString(),
    venue: 'Eden Gardens, Kolkata',
    status: 'live',
    scores: {
      home: { runs: 185, wickets: 4, overs: 18.2 },
      away: { runs: 0, wickets: 0, overs: 0 }
    },
    currentInnings: 1
  },
  {
    id: 'm2',
    homeTeamId: 'csk',
    awayTeamId: 'rr',
    date: new Date(Date.now() + 86400000).toISOString(),
    venue: 'MA Chidambaram Stadium, Chennai',
    status: 'upcoming'
  }
];
