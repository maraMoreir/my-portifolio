using Portfolio.Domain.Radar;

namespace Portfolio.Application.Radar;

public interface IRadarRepository
{
    Task<IReadOnlyList<RadarNewsItem>> GetLatestAsync(int take, CancellationToken cancellationToken = default);

    Task<(IReadOnlyList<RadarNewsItem> Items, int Total)> SearchAsync(string? search, IReadOnlyList<string> topics, int skip, int take, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<RadarNewsItem>> GetAllForUpdateAsync(CancellationToken cancellationToken = default);

    Task<(int Total, int Sources, DateTime? LastCollectedAt, IReadOnlyList<string> TopicStrings)> GetStatsAsync(CancellationToken cancellationToken = default);

    Task<IReadOnlySet<string>> GetExistingUrlsAsync(IEnumerable<string> urls, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<string>> GetRecentTitlesAsync(DateTime since, CancellationToken cancellationToken = default);

    Task AddRangeAsync(IEnumerable<RadarNewsItem> items, CancellationToken cancellationToken = default);

    Task SaveChangesAsync(CancellationToken cancellationToken = default);
}
