import { useState, useEffect } from 'react';
import { Match } from '../data/types';
import { MOCK_MATCHES } from '../data/mockData';

export function useLiveMatch(matchId: string) {
  const foundMatch = MOCK_MATCHES.find(m => m.id === matchId) || MOCK_MATCHES[0];
  const [match, setMatch] = useState<Match>(foundMatch);

  useEffect(() => {
    // Simulate live updates
    const interval = setInterval(() => {
      setMatch(prev => {
        if (!prev || prev.status !== 'live' || !prev.scores) return prev;
        
        const newOvers = prev.scores.home.overs + 0.1;
        const runsScored = Math.floor(Math.random() * 7);
        const isWicket = Math.random() > 0.95;

        return {
          ...prev,
          scores: {
            ...prev.scores,
            home: {
              runs: prev.scores.home.runs + runsScored,
              wickets: prev.scores.home.wickets + (isWicket ? 1 : 0),
              overs: Number(newOvers.toFixed(1)) > (Math.floor(newOvers) + 0.5) ? Math.floor(newOvers) + 1 : Number(newOvers.toFixed(1))
            }
          }
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return { match };
}
