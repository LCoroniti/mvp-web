export interface ScheduledTaskDto {
    id: string;
    executionTime: string;
    isMatchTask: boolean;
    taskName: string;
    matchId?: string;
    homeTeam?: string;
    guestTeam?: string;
    matchDateTime?: string;
}
