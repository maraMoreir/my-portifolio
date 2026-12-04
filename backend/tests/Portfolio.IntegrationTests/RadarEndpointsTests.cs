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
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            db.RadarNews.AddRange(
                new RadarNewsItem("Antiga sobre NF-e", $"https://a.com/{Guid.NewGuid()}", "Fonte", DateTime.UtcNow.AddDays(-2), ["NF-e"]),
                new RadarNewsItem("Nova sobre NFS-e", $"https://a.com/{Guid.NewGuid()}", "Fonte", DateTime.UtcNow, ["NFS-e", "Reforma Tributária"]));
            await db.SaveChangesAsync();
        }

        var response = await _factory.CreateClient().GetAsync("/api/radar?take=2");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var news = await response.Content.ReadFromJsonAsync<RadarNewsResponse[]>();
        Assert.NotNull(news);
        Assert.Equal(2, news.Length);
        Assert.Equal("Nova sobre NFS-e", news[0].Title);
        Assert.Equal(["NFS-e", "Reforma Tributária"], news[0].Topics);
    }
}
