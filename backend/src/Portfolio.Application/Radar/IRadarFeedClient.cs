namespace Portfolio.Application.Radar;

/// <summary>Downloads and parses the configured RSS feeds. Implemented in Infrastructure with HttpClient.</summary>
public interface IRadarFeedClient
{
    Task<IReadOnlyList<FeedItem>> FetchAllAsync(CancellationToken cancellationToken = default);
}
