export interface MatchDto {
    id: string;
    homeTeamName: string;
    guestTeamName: string;
    homeTeamLogoBase64: string;
    guestTeamLogoBase64: string;
    matchDate: string;  // Use string for date
    players: PlayerDto[];
    gender: Gender;
    league: League;
}

export interface Gender {
    id: number;
    name: string;
}

export interface League {
    id: number;
    name: string;
}

export interface PlayerDto {
    id: string;
    firstName: string;
    surname: string;
    teamName: string;
    jerseyNumber: number;
}
