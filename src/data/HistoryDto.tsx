import {PlayerDto, Gender, League} from "./MatchDto";

export interface MatchHistoryDto {
    id: string;
    homeTeamName: string;
    guestTeamName: string;
    homeTeamLogoBase64: string;
    guestTeamLogoBase64: string;
    matchDate: string;
    gender: Gender;
    league: League;
    votes: Vote[];
    homeGoals: number;
    guestGoals: number;
}

export interface Vote {
    player: PlayerDto;
    votingPercentage: number;
}

export function getDistinctLeagueNames(matches: MatchHistoryDto[]): string[] {
    const leagueNames = matches
        .map(match => match.league.name)
        .filter((name, index, self) => self.indexOf(name) === index); 
    return leagueNames;
}