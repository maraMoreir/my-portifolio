using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using Portfolio.Application.Radar;
using Portfolio.Domain.Radar;

namespace Portfolio.Infrastructure.Persistence;

public class RadarRepository : IRadarRepository
{
    private readonly AppDbContext _dbContext;

    public RadarRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<RadarNewsItem>> GetLatestAsync(int take, CancellationToken cancellationToken = default) =>
        await _dbContext.RadarNews
            .AsNoTracking()
            .OrderByDescending(news => news.PublishedAt)
            .Take(take)
            .ToListAsync(cancellationToken);

    public async Task<(IReadOnlyList<RadarNewsItem> Items, int Total)> SearchAsync(string? search, IReadOnlyList<string> topics, int skip, int take, CancellationToken cancellationToken = default)
    {
        var query = _dbContext.RadarNews.AsNoTracking();

        if (search is not null)
        {
            var term = search.ToLower();
            query = query.Where(news => news.Title.ToLower().Contains(term) || news.Source.ToLower().Contains(term));
        }

        if (topics.Count > 0)
        {
            var newsParameter = Expression.Parameter(typeof(RadarNewsItem), "news");
            var wrappedTopics = Expression.Call(
                typeof(string).GetMethod(nameof(string.Concat), [typeof(string), typeof(string), typeof(string)])!,
                Expression.Constant(","),
                Expression.Property(newsParameter, nameof(RadarNewsItem.Topics)),
                Expression.Constant(","));
            var containsMethod = typeof(string).GetMethod(nameof(string.Contains), [typeof(string)])!;
            var anyTopic = topics
                .Select(topic => (Expression)Expression.Call(wrappedTopics, containsMethod, Expression.Constant("," + topic + ",")))
                .Aggregate(Expression.OrElse);
            query = query.Where(Expression.Lambda<Func<RadarNewsItem, bool>>(anyTopic, newsParameter));
        }

        var total = await query.CountAsync(cancellationToken);
        var items = await query
            .OrderByDescending(news => news.PublishedAt)
            .Skip(skip)
            .Take(take)
            .ToListAsync(cancellationToken);

        return (items, total);
    }

    public async Task<IReadOnlySet<string>> GetExistingUrlsAsync(IEnumerable<string> urls, CancellationToken cancellationToken = default)
    {
        var distinctUrls = urls.Distinct().ToList();
        var existing = await _dbContext.RadarNews.Where(news => distinctUrls.Contains(news.Url)).Select(news => news.Url).ToListAsync(cancellationToken);
        return existing.ToHashSet();
    }

    public async Task<IReadOnlyList<string>> GetRecentTitlesAsync(DateTime since, CancellationToken cancellationToken = default) =>
        await _dbContext.RadarNews.Where(news => news.CollectedAt >= since).Select(news => news.Title).ToListAsync(cancellationToken);

    public async Task AddRangeAsync(IEnumerable<RadarNewsItem> items, CancellationToken cancellationToken = default) =>
        await _dbContext.RadarNews.AddRangeAsync(items, cancellationToken);

    public Task SaveChangesAsync(CancellationToken cancellationToken = default) => _dbContext.SaveChangesAsync(cancellationToken);

    public async Task<IReadOnlyList<RadarNewsItem>> GetAllForUpdateAsync(CancellationToken cancellationToken = default) =>
        await _dbContext.RadarNews.ToListAsync(cancellationToken);

    public async Task<(int Total, int Sources, DateTime? LastCollectedAt, IReadOnlyList<string> TopicStrings)> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var total = await _dbContext.RadarNews.CountAsync(cancellationToken);
        var sources = await _dbContext.RadarNews.Select(news => news.Source).Distinct().CountAsync(cancellationToken);
        var lastCollectedAt = await _dbContext.RadarNews.MaxAsync(news => (DateTime?)news.CollectedAt, cancellationToken);
        var topicStrings = await _dbContext.RadarNews.Select(news => news.Topics).Distinct().ToListAsync(cancellationToken);
        return (total, sources, lastCollectedAt, topicStrings);
    }
}
