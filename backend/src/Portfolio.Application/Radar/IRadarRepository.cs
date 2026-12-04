using Portfolio.Domain.Radar;

namespace Portfolio.Application.Radar;

public interface IRadarRepository
{
    Task<IReadOnlyList<RadarNewsItem>> GetLatestAsync(int take, CancellationToken ct = default);

    /// <summary>Returns which of the given URLs are already stored.</summary>
    Task<IReadOnlySet<string>> GetExistingUrlsAsync(IEnumerable<string> urls, CancellationToken ct = default);

    /// <summary>Recent headlines, used to skip the same story arriving through another feed with a different link.</summary>
    Task<IReadOnlyList<string>> GetRecentTitlesAsync(DateTime since, CancellationToken ct = default);

    Task AddRangeAsync(IEnumerable<RadarNewsItem> items, CancellationToken ct = default);

    Task SaveChangesAsync(CancellationToken ct = default);
}
