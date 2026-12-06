using Portfolio.Domain.Radar;

namespace Portfolio.Application.Radar;

public interface IRadarRepository
{
    Task<IReadOnlyList<RadarNewsItem>> GetLatestAsync(int take, CancellationToken ct = default);

    /// <summary>Newest first; <paramref name="search"/> matches title or source (case-insensitive); with <paramref name="topics"/>, items having any of them.</summary>
    Task<(IReadOnlyList<RadarNewsItem> Items, int Total)> SearchAsync(string? search, IReadOnlyList<string> topics, int skip, int take, CancellationToken ct = default);

    /// <summary>Every stored item, tracked, so their topics can be recalculated.</summary>
    Task<IReadOnlyList<RadarNewsItem>> GetAllForUpdateAsync(CancellationToken ct = default);

    /// <summary>Totals for the indicators: item count, distinct sources, last collection time and each item's topic string.</summary>
    Task<(int Total, int Sources, DateTime? LastCollectedAt, IReadOnlyList<string> TopicStrings)> GetStatsAsync(CancellationToken ct = default);

    /// <summary>Returns which of the given URLs are already stored.</summary>
    Task<IReadOnlySet<string>> GetExistingUrlsAsync(IEnumerable<string> urls, CancellationToken ct = default);

    /// <summary>Recent headlines, used to skip the same story arriving through another feed with a different link.</summary>
    Task<IReadOnlyList<string>> GetRecentTitlesAsync(DateTime since, CancellationToken ct = default);

    Task AddRangeAsync(IEnumerable<RadarNewsItem> items, CancellationToken ct = default);

    Task SaveChangesAsync(CancellationToken ct = default);
}
