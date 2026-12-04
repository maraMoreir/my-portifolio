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
}
