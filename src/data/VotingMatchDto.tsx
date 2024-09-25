export interface PlayerDto {
    id: string;
    firstName: string;
    surname: string;
    teamName: string;
    jerseyNumber: number;
}

export interface VotingMatchDto {
    id: string;
    homeTeamName: string;
    guestTeamName: string;
    homeTeamLogoBase64: string;
    guestTeamLogoBase64: string;
    matchDate: string;
    players: PlayerDto[];
}
