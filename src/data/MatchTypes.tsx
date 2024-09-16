export interface Player {
    id: string;
    name: string;
    teamId: string;
}

export interface Vote {
    playerId: string;
}

export interface Match {
    id: string;
    homeTeamId: string;
    awayTeamId: string;
    matchDate: string;
    players: Player[];
    votes: Vote[];
}

export interface Team {
    id: string;
    name: string;
    clubId: string;
    gender: string;
}

export interface Club {
    id: string;
    name: string;
    imageUrl: string;
}