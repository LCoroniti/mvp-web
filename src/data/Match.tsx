export interface Club {
  id: number;
  name: string;
  logoUrl: string;
}

export interface Gender {
  id: number;
  name: string;
}

export interface League {
  id: number;
  name: string;
  leaguePlanUrl: string;
  groupdId: string;
  season: string;
}

export interface Team {
  id: number;
  name: string;
  club: Club;
  gender: Gender;
  league: League;
}

export interface Match {
  id: number;
  matchDate: string;
  homeTeam: Team;
  guestTeam: Team;
  players: any[];
  homeGoals: number;
  guestGoals: number;
  nuligaMatchId: string;
}