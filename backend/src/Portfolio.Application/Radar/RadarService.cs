using Portfolio.Domain.Radar;

namespace Portfolio.Application.Radar;

public class RadarService
{
    private readonly IRadarRepository _repository;
    private readonly IRadarFeedClient _feedClient;

    public RadarService(IRadarRepository repository, IRadarFeedClient feedClient)
    {
        _repository = repository;
        _feedClient = feedClient;
    }

    public async Task<IReadOnlyList<RadarNewsDto>> GetLatestAsync(int take, CancellationToken ct = default)
    {
        var items = await _repository.GetLatestAsync(Math.Clamp(take, 1, 50), ct);
        return items.Select(i => new RadarNewsDto(i.Id, i.Title, i.Url, i.Source, i.PublishedAt, i.TopicList)).ToList();
    }

    public async Task<RadarPageDto> SearchAsync(string? search, string? topic, int page, int pageSize, CancellationToken ct = default)
    {
        pageSize = Math.Clamp(pageSize, 1, 50);
        page = Math.Max(1, page);
        search = string.IsNullOrWhiteSpace(search) ? null : search.Trim();
        topic = string.IsNullOrWhiteSpace(topic) ? null : topic.Trim();

        var (items, total) = await _repository.SearchAsync(search, topic, (page - 1) * pageSize, pageSize, ct);
        var totalPages = (int)Math.Ceiling(total / (double)pageSize);

        return new RadarPageDto(
            items.Select(i => new RadarNewsDto(i.Id, i.Title, i.Url, i.Source, i.PublishedAt, i.TopicList)).ToList(),
            page,
            pageSize,
            total,
            totalPages);
    }

    /// <summary>Fetches every feed, keeps only tax-reform or fiscal-document headlines not seen before, and stores them. Returns how many were added.</summary>
    public async Task<int> RefreshAsync(CancellationToken ct = default)
    {
        var fetched = await _feedClient.FetchAllAsync(ct);

        var candidates = fetched
            .Select(item => (Item: item, Topics: FiscalDocumentFilter.Match(item.Title)))
            .Where(x => x.Topics.Count > 0)
            .ToList();

        if (candidates.Count == 0)
        {
            return 0;
        }

        var existingUrls = await _repository.GetExistingUrlsAsync(candidates.Select(c => c.Item.Url), ct);
        var seenTitles = (await _repository.GetRecentTitlesAsync(DateTime.UtcNow.AddDays(-60), ct))
            .Select(FiscalDocumentFilter.Normalize)
            .ToHashSet();

        var toAdd = new List<RadarNewsItem>();
        var batchUrls = new HashSet<string>();
        foreach (var (item, topics) in candidates.OrderByDescending(c => c.Item.PublishedAt))
        {
            var normalizedTitle = FiscalDocumentFilter.Normalize(item.Title);
            if (item.Url.Length > 2048 || existingUrls.Contains(item.Url) || !batchUrls.Add(item.Url) || !seenTitles.Add(normalizedTitle))
            {
                continue;
            }

            toAdd.Add(new RadarNewsItem(Truncate(item.Title, 500), item.Url, Truncate(item.Source, 200), item.PublishedAt, topics));
        }

        if (toAdd.Count > 0)
        {
            await _repository.AddRangeAsync(toAdd, ct);
            await _repository.SaveChangesAsync(ct);
        }

        return toAdd.Count;
    }

    private static string Truncate(string value, int max) => value.Length <= max ? value : value[..max];
}
