namespace Portfolio.Application.Radar;

public sealed record RadarStatsDto(int TotalItems, int TopicsTracked, int Sources, DateTime? LastCollectedAt);
