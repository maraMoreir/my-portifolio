using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using Portfolio.Application.Radar;
using Portfolio.Domain.Radar;

namespace Portfolio.Infrastructure.Persistence;

public class RadarRepository : IRadarRepository
{
    private readonly AppDbContext _db;

    public RadarRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IReadOnlyList<RadarNewsItem>> GetLatestAsync(int take, CancellationToken ct = default) =>
        await _db.RadarNews
            .AsNoTracking()
            .OrderByDescending(n => n.PublishedAt)
            .Take(take)
            .ToListAsync(ct);

    public async Task<(IReadOnlyList<RadarNewsItem> Items, int Total)> SearchAsync(string? search, IReadOnlyList<string> topics, int skip, int take, CancellationToken ct = default)
    {
        var query = _db.RadarNews.AsNoTracking();

        if (search is not null)
        {
            var term = search.ToLower();
            query = query.Where(n => n.Title.ToLower().Contains(term) || n.Source.ToLower().Contains(term));
        }

        if (topics.Count > 0)
        {
            // Topics is a comma-separated list; wrap both sides in commas so
            // "BP-e" doesn't also match "BP-e TM". Any of the given topics counts.
            var item = Expression.Parameter(typeof(RadarNewsItem), "n");
            var wrappedTopics = Expression.Call(
                typeof(string).GetMethod(nameof(string.Concat), [typeof(string), typeof(string), typeof(string)])!,
                Expression.Constant(","),
                Expression.Property(item, nameof(RadarNewsItem.Topics)),
                Expression.Constant(","));
            var contains = typeof(string).GetMethod(nameof(string.Contains), [typeof(string)])!;
            var anyTopic = topics
                .Select(t => (Expression)Expression.Call(wrappedTopics, contains, Expression.Constant("," + t + ",")))
                .Aggregate(Expression.OrElse);
            query = query.Where(Expression.Lambda<Func<RadarNewsItem, bool>>(anyTopic, item));
        }

        var total = await query.CountAsync(ct);
        var items = await query
            .OrderByDescending(n => n.PublishedAt)
            .Skip(skip)
            .Take(take)
            .ToListAsync(ct);

        return (items, total);
    }

    public async Task<IReadOnlySet<string>> GetExistingUrlsAsync(IEnumerable<string> urls, CancellationToken ct = default)
    {
        var list = urls.Distinct().ToList();
        var existing = await _db.RadarNews.Where(n => list.Contains(n.Url)).Select(n => n.Url).ToListAsync(ct);
        return existing.ToHashSet();
    }

    public async Task<IReadOnlyList<string>> GetRecentTitlesAsync(DateTime since, CancellationToken ct = default) =>
        await _db.RadarNews.Where(n => n.CollectedAt >= since).Select(n => n.Title).ToListAsync(ct);

    public async Task AddRangeAsync(IEnumerable<RadarNewsItem> items, CancellationToken ct = default) =>
        await _db.RadarNews.AddRangeAsync(items, ct);

    public Task SaveChangesAsync(CancellationToken ct = default) => _db.SaveChangesAsync(ct);

    public async Task<IReadOnlyList<RadarNewsItem>> GetAllForUpdateAsync(CancellationToken ct = default) =>
        await _db.RadarNews.ToListAsync(ct);

    public async Task<(int Total, int Sources, DateTime? LastCollectedAt, IReadOnlyList<string> TopicStrings)> GetStatsAsync(CancellationToken ct = default)
    {
        var total = await _db.RadarNews.CountAsync(ct);
        var sources = await _db.RadarNews.Select(n => n.Source).Distinct().CountAsync(ct);
        var lastCollectedAt = await _db.RadarNews.MaxAsync(n => (DateTime?)n.CollectedAt, ct);
        var topicStrings = await _db.RadarNews.Select(n => n.Topics).Distinct().ToListAsync(ct);
        return (total, sources, lastCollectedAt, topicStrings);
    }
}
