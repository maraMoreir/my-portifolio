using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Portfolio.Application.Radar;

namespace Portfolio.Infrastructure.Radar;

public class RadarFeedClient : IRadarFeedClient
{
    private readonly HttpClient _http;
    private readonly RadarOptions _options;
    private readonly ILogger<RadarFeedClient> _logger;

    public RadarFeedClient(HttpClient http, IOptions<RadarOptions> options, ILogger<RadarFeedClient> logger)
    {
        _http = http;
        _options = options.Value;
        _logger = logger;
    }

    public async Task<IReadOnlyList<FeedItem>> FetchAllAsync(CancellationToken ct = default)
    {
        var results = await Task.WhenAll(_options.Feeds.Select(feed => FetchAsync(feed, ct)));
        return results.SelectMany(r => r).ToList();
    }

    private async Task<IReadOnlyList<FeedItem>> FetchAsync(RadarFeed feed, CancellationToken ct)
    {
        try
        {
            var xml = await _http.GetStringAsync(feed.Url, ct);
            var items = RssFeedParser.Parse(xml, feed.Name);
            _logger.LogInformation("Radar: feed {Feed} retornou {Count} itens.", feed.Name, items.Count);
            return items;
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException)
        {
            // One feed being down must not stop the others.
            _logger.LogWarning(ex, "Radar: falha ao ler o feed {Feed}.", feed.Name);
            return [];
        }
    }
}
