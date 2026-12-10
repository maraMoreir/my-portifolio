using Moq;
using Portfolio.Application.Radar;
using Portfolio.Domain.Radar;

namespace Portfolio.UnitTests.Radar;

public class RadarServiceTests
{
    private readonly Mock<IRadarRepository> _repository = new();
    private readonly Mock<IRadarFeedClient> _feedClient = new();
    private readonly RadarService _sut;
    private List<RadarNewsItem> _added = [];

    public RadarServiceTests()
    {
        _repository.Setup(repository => repository.GetExistingUrlsAsync(It.IsAny<IEnumerable<string>>(), default))
            .ReturnsAsync(new HashSet<string> { "https://a.com/ja-salva" });
        _repository.Setup(repository => repository.GetRecentTitlesAsync(It.IsAny<DateTime>(), default))
            .ReturnsAsync(["Título já visto sobre NF-e"]);
        _repository.Setup(repository => repository.AddRangeAsync(It.IsAny<IEnumerable<RadarNewsItem>>(), default))
            .Callback<IEnumerable<RadarNewsItem>, CancellationToken>((items, _) => _added = items.ToList())
            .Returns(Task.CompletedTask);

        _sut = new RadarService(_repository.Object, _feedClient.Object);
    }

    [Fact]
    public async Task RefreshAsync_stores_only_new_fiscal_document_headlines()
    {
        var now = DateTime.UtcNow;
        _feedClient.Setup(feedClient => feedClient.FetchAllAsync(default)).ReturnsAsync(
        [
            new FeedItem("IBS e CBS na NFC-e: novas regras", "https://a.com/1", "Fonte A", now),
            new FeedItem("IBS e CBS na NFC-e: novas regras", "https://b.com/mesma-noticia", "Fonte B", now),
            new FeedItem("NFC-e: título diferente, mesmo link", "https://a.com/1", "Fonte B", now),
            new FeedItem("Bolsa fecha em alta", "https://a.com/2", "Fonte A", now),
            new FeedItem("Notícia antiga de CT-e", "https://a.com/ja-salva", "Fonte A", now),
            new FeedItem("TÍTULO JÁ VISTO sobre NF-e", "https://c.com/3", "Fonte C", now),
        ]);

        var added = await _sut.RefreshAsync();

        Assert.Equal(1, added);
        var item = Assert.Single(_added);
        Assert.Equal("https://a.com/1", item.Url);
        Assert.Equal(["NFC-e", "IBS", "CBS"], item.TopicList);
        _repository.Verify(repository => repository.SaveChangesAsync(default), Times.Once);
    }

    [Fact]
    public async Task RefreshAsync_does_not_save_when_nothing_matches()
    {
        _feedClient.Setup(feedClient => feedClient.FetchAllAsync(default)).ReturnsAsync(
            [new FeedItem("Bolsa sobe 2%", "https://a.com/x", "Fonte", DateTime.UtcNow)]);

        Assert.Equal(0, await _sut.RefreshAsync());
        _repository.Verify(repository => repository.SaveChangesAsync(default), Times.Never);
    }

    [Fact]
    public async Task SearchAsync_clamps_paging_and_reports_total_pages()
    {
        var item = new RadarNewsItem("CT-e e IBS", "https://a.com/1", "Fonte", DateTime.UtcNow, ["CT-e"]);
        _repository.Setup(repository => repository.SearchAsync("cancellationToken-e", It.Is<IReadOnlyList<string>>(topics => topics.Count == 0), 50, 50, default))
            .ReturnsAsync(([item], 120));

        var page = await _sut.SearchAsync("  cancellationToken-e ", " ", page: 2, pageSize: 500);

        Assert.Equal(2, page.Page);
        Assert.Equal(50, page.PageSize);
        Assert.Equal(120, page.TotalItems);
        Assert.Equal(3, page.TotalPages);
        Assert.Equal("CT-e e IBS", Assert.Single(page.Items).Title);
    }

    [Fact]
    public async Task SearchAsync_treats_page_below_one_as_first_page()
    {
        _repository.Setup(repository => repository.SearchAsync(null, It.Is<IReadOnlyList<string>>(topics => topics.SequenceEqual(new[] { "NF-e" })), 0, 9, default))
            .ReturnsAsync((Array.Empty<RadarNewsItem>(), 0));

        var page = await _sut.SearchAsync(null, "NF-e", page: 0, pageSize: 9);

        Assert.Equal(1, page.Page);
        Assert.Equal(0, page.TotalPages);
        Assert.Empty(page.Items);
    }

    [Fact]
    public async Task SearchAsync_splits_comma_separated_topics()
    {
        _repository.Setup(repository => repository.SearchAsync(null, It.IsAny<IReadOnlyList<string>>(), 0, 9, default))
            .ReturnsAsync((Array.Empty<RadarNewsItem>(), 0));

        await _sut.SearchAsync(null, "BP-e, BP-e TM,BP-e TA,", page: 1, pageSize: 9);

        _repository.Verify(repository => repository.SearchAsync(null,
            It.Is<IReadOnlyList<string>>(topics => topics.SequenceEqual(new[] { "BP-e", "BP-e TM", "BP-e TA" })), 0, 9, default));
    }

    [Fact]
    public async Task ReclassifyAsync_updates_topics_with_current_rules()
    {
        var item = new RadarNewsItem("Ajuste SINIEF altera layout da NF-e", "https://a.com/1", "Fonte", DateTime.UtcNow, ["NF-e"]);
        var unchanged = new RadarNewsItem("CBS na NFC-e", "https://a.com/2", "Fonte", DateTime.UtcNow, ["NFC-e", "CBS"]);
        _repository.Setup(repository => repository.GetAllForUpdateAsync(default)).ReturnsAsync([item, unchanged]);

        Assert.Equal(1, await _sut.ReclassifyAsync());
        Assert.Equal(["NF-e", "Ajuste SINIEF", "Legislação"], item.TopicList);
        _repository.Verify(repository => repository.SaveChangesAsync(default), Times.Once);
    }

    [Fact]
    public async Task GetStatsAsync_counts_distinct_topics()
    {
        var collected = new DateTime(2026, 12, 6, 12, 0, 0, DateTimeKind.Utc);
        _repository.Setup(repository => repository.GetStatsAsync(default))
            .ReturnsAsync((120, 14, collected, (IReadOnlyList<string>)["NF-e,IBS", "IBS,CBS", "CT-e"]));

        var stats = await _sut.GetStatsAsync();

        Assert.Equal(new RadarStatsDto(120, 4, 14, collected), stats);
    }
}
