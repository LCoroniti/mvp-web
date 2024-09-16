export interface ClubDTO {
    id: string;
    name: string;
    imageUrl: string;
}

export interface TeamDTO {
    id: string;
    name: string;
    club: ClubDTO;
}

export interface MatchDTO {
    id: string;
    homeTeamId: string;
    awayTeamId: string;
    matchDate: string;
    players: any[];
    votes: any[];
    homeTeam: TeamDTO;
    awayTeam: TeamDTO;
}