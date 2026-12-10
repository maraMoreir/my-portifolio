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

    public async Task<IReadOnlyList<RadarNewsDto>> GetLatestAsync(int take, CancellationToken cancellationToken = default)
    {
        var items = await _repository.GetLatestAsync(Math.Clamp(take, 1, 50), cancellationToken);
        return items.Select(ToDto).ToList();
    }

    public async Task<RadarPageDto> SearchAsync(string? search, string? topic, int page, int pageSize, CancellationToken cancellationToken = default)
    {
        pageSize = Math.Clamp(pageSize, 1, 50);
        page = Math.Max(1, page);
        search = string.IsNullOrWhiteSpace(search) ? null : search.Trim();
        var topics = (topic ?? string.Empty)
            .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Distinct()
            .Take(20)
            .ToList();

        var (items, total) = await _repository.SearchAsync(search, topics, (page - 1) * pageSize, pageSize, cancellationToken);
        var totalPages = (int)Math.Ceiling(total / (double)pageSize);

        return new RadarPageDto(
            items.Select(ToDto).ToList(),
            page,
            pageSize,
            total,
            totalPages);
    }

    public async Task<RadarStatsDto> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var (total, sources, lastCollectedAt, topicStrings) = await _repository.GetStatsAsync(cancellationToken);
        var topicsTracked = topicStrings
            .SelectMany(topicString => topicString.Split(',', StringSplitOptions.RemoveEmptyEntries))
            .Distinct()
            .Count();
        return new RadarStatsDto(total, topicsTracked, sources, lastCollectedAt);
    }

    public async Task<int> ReclassifyAsync(CancellationToken cancellationToken = default)
    {
        var items = await _repository.GetAllForUpdateAsync(cancellationToken);
        var changed = 0;
        foreach (var item in items)
        {
            var topics = FiscalDocumentFilter.Match(item.Title);
            if (topics.Count > 0 && item.UpdateTopics(topics))
            {
                changed++;
            }
        }

        if (changed > 0)
        {
            await _repository.SaveChangesAsync(cancellationToken);
        }

        return changed;
    }

    public async Task<int> RefreshAsync(CancellationToken cancellationToken = default)
    {
        var fetched = await _feedClient.FetchAllAsync(cancellationToken);

        var candidates = fetched
            .Select(item => (Item: item, Topics: FiscalDocumentFilter.Match(item.Title)))
            .Where(candidate => candidate.Topics.Count > 0)
            .ToList();

        if (candidates.Count == 0)
        {
            return 0;
        }

        var existingUrls = await _repository.GetExistingUrlsAsync(candidates.Select(candidate => candidate.Item.Url), cancellationToken);
        var seenTitles = (await _repository.GetRecentTitlesAsync(DateTime.UtcNow.AddDays(-60), cancellationToken))
            .Select(FiscalDocumentFilter.Normalize)
            .ToHashSet();

        var toAdd = new List<RadarNewsItem>();
        var batchUrls = new HashSet<string>();
        foreach (var (item, topics) in candidates.OrderByDescending(candidate => candidate.Item.PublishedAt))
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
            await _repository.AddRangeAsync(toAdd, cancellationToken);
            await _repository.SaveChangesAsync(cancellationToken);
        }

        return toAdd.Count;
    }

    private static RadarNewsDto ToDto(RadarNewsItem item) =>
        new(item.Id, item.Title, item.Url, item.Source, item.PublishedAt, item.TopicList);

    private static string Truncate(string value, int maxLength) => value.Length <= maxLength ? value : value[..maxLength];
}
