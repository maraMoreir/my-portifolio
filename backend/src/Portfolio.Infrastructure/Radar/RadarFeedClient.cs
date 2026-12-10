using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Portfolio.Application.Radar;

namespace Portfolio.Infrastructure.Radar;

public class RadarFeedClient : IRadarFeedClient
{
    private readonly HttpClient _httpClient;
    private readonly RadarOptions _options;
    private readonly ILogger<RadarFeedClient> _logger;

    public RadarFeedClient(HttpClient httpClient, IOptions<RadarOptions> options, ILogger<RadarFeedClient> logger)
    {
        _httpClient = httpClient;
        _options = options.Value;
        _logger = logger;
    }

    public async Task<IReadOnlyList<FeedItem>> FetchAllAsync(CancellationToken cancellationToken = default)
    {
        var results = await Task.WhenAll(_options.Feeds.Select(feed => FetchAsync(feed, cancellationToken)));
        return results.SelectMany(feedItems => feedItems).ToList();
    }

    private async Task<IReadOnlyList<FeedItem>> FetchAsync(RadarFeed feed, CancellationToken cancellationToken)
    {
        try
        {
            var xml = await _httpClient.GetStringAsync(feed.Url, cancellationToken);
            var items = RssFeedParser.Parse(xml, feed.Name);
            _logger.LogInformation("Radar: feed {Feed} retornou {Count} itens.", feed.Name, items.Count);
            return items;
        }
        catch (Exception exception) when (exception is HttpRequestException or TaskCanceledException)
        {
            _logger.LogWarning(exception, "Radar: falha ao ler o feed {Feed}.", feed.Name);
            return [];
        }
    }
}
