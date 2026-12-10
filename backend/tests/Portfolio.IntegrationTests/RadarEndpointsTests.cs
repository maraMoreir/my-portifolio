using System.Net;
using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Portfolio.Domain.Radar;
using Portfolio.Infrastructure.Persistence;

namespace Portfolio.IntegrationTests;

public class RadarEndpointsTests : IClassFixture<PortfolioApiFactory>
{
    private readonly PortfolioApiFactory _factory;

    public RadarEndpointsTests(PortfolioApiFactory factory)
    {
        _factory = factory;
    }

    private sealed record RadarNewsResponse(string Title, string Url, string Source, DateTime PublishedAt, string[] Topics);

    [Fact]
    public async Task Public_endpoint_returns_stored_news_newest_first_without_auth()
    {
        using (var scope = _factory.Services.CreateScope())
        {
            var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            dbContext.RadarNews.AddRange(
                new RadarNewsItem("Antiga sobre NF-e", $"https://a.com/{Guid.NewGuid()}", "Fonte", DateTime.UtcNow.AddDays(-2), ["NF-e"]),
                new RadarNewsItem("Nova sobre NFS-e", $"https://a.com/{Guid.NewGuid()}", "Fonte", DateTime.UtcNow, ["NFS-e", "Reforma Tributária"]));
            await dbContext.SaveChangesAsync();
        }

        var response = await _factory.CreateClient().GetAsync("/api/radar?take=2");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var news = await response.Content.ReadFromJsonAsync<RadarNewsResponse[]>();
        Assert.NotNull(news);
        Assert.Equal(2, news.Length);
        Assert.Equal("Nova sobre NFS-e", news[0].Title);
        Assert.Equal(["NFS-e", "Reforma Tributária"], news[0].Topics);
    }

    private sealed record RadarPageResponse(RadarNewsResponse[] Items, int Page, int PageSize, int TotalItems, int TotalPages);

    [Fact]
    public async Task Search_endpoint_filters_by_text_and_exact_topic_and_pages_results()
    {
        var tag = Guid.NewGuid().ToString("N")[..8];
        using (var scope = _factory.Services.CreateScope())
        {
            var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var now = DateTime.UtcNow;
            for (var index = 0; index < 5; index++)
            {
                dbContext.RadarNews.Add(new RadarNewsItem($"BP-e {tag} número {index}", $"https://a.com/{Guid.NewGuid()}", "Fonte", now.AddMinutes(-index), ["BP-e"]));
            }

            dbContext.RadarNews.Add(new RadarNewsItem($"BP-e TM {tag}", $"https://a.com/{Guid.NewGuid()}", "Fonte", now, ["BP-e TM"]));
            await dbContext.SaveChangesAsync();
        }

        var client = _factory.CreateClient();
        var response = await client.GetAsync($"/api/radar/search?q={tag.ToUpperInvariant()}&topic=BP-e&page=2&pageSize=2");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var page = await response.Content.ReadFromJsonAsync<RadarPageResponse>();
        Assert.NotNull(page);
        Assert.Equal(5, page.TotalItems);
        Assert.Equal(3, page.TotalPages);
        Assert.Equal(2, page.Page);
        Assert.Equal([$"BP-e {tag} número 2", $"BP-e {tag} número 3"], page.Items.Select(news => news.Title));
    }

    [Fact]
    public async Task Search_endpoint_accepts_several_topics_and_stats_reports_totals()
    {
        var tag = Guid.NewGuid().ToString("N")[..8];
        using (var scope = _factory.Services.CreateScope())
        {
            var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            dbContext.RadarNews.AddRange(
                new RadarNewsItem($"BP-e {tag}", $"https://a.com/{Guid.NewGuid()}", "Fonte X", DateTime.UtcNow, ["BP-e"]),
                new RadarNewsItem($"BP-e TA {tag}", $"https://a.com/{Guid.NewGuid()}", "Fonte X", DateTime.UtcNow, ["BP-e TA"]),
                new RadarNewsItem($"NF-e {tag}", $"https://a.com/{Guid.NewGuid()}", "Fonte X", DateTime.UtcNow, ["NF-e"]));
            await dbContext.SaveChangesAsync();
        }

        var client = _factory.CreateClient();
        var page = await client.GetFromJsonAsync<RadarPageResponse>($"/api/radar/search?q={tag}&topic=BP-e,BP-e TM,BP-e TA");
        Assert.NotNull(page);
        Assert.Equal(2, page.TotalItems);

        var stats = await client.GetFromJsonAsync<RadarStatsResponse>("/api/radar/stats");
        Assert.NotNull(stats);
        Assert.True(stats.TotalItems >= 3);
        Assert.True(stats.TopicsTracked >= 3);
        Assert.True(stats.Sources >= 1);
        Assert.NotNull(stats.LastCollectedAt);
    }

    private sealed record RadarStatsResponse(int TotalItems, int TopicsTracked, int Sources, DateTime? LastCollectedAt);
}
