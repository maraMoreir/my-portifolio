namespace Portfolio.Application.Radar;

/// <summary>Real numbers shown above the Radar list.</summary>
public sealed record RadarStatsDto(int TotalItems, int TopicsTracked, int Sources, DateTime? LastCollectedAt);
