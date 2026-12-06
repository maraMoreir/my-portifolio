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
        _repository.Setup(r => r.GetExistingUrlsAsync(It.IsAny<IEnumerable<string>>(), default))
            .ReturnsAsync(new HashSet<string> { "https://a.com/ja-salva" });
        _repository.Setup(r => r.GetRecentTitlesAsync(It.IsAny<DateTime>(), default))
            .ReturnsAsync(["Título já visto sobre NF-e"]);
        _repository.Setup(r => r.AddRangeAsync(It.IsAny<IEnumerable<RadarNewsItem>>(), default))
            .Callback<IEnumerable<RadarNewsItem>, CancellationToken>((items, _) => _added = items.ToList())
            .Returns(Task.CompletedTask);

        _sut = new RadarService(_repository.Object, _feedClient.Object);
    }

    [Fact]
    public async Task RefreshAsync_stores_only_new_fiscal_document_headlines()
    {
        var now = DateTime.UtcNow;
        _feedClient.Setup(f => f.FetchAllAsync(default)).ReturnsAsync(
        [
            new FeedItem("IBS e CBS na NFC-e: novas regras", "https://a.com/1", "Fonte A", now),
            new FeedItem("IBS e CBS na NFC-e: novas regras", "https://b.com/mesma-noticia", "Fonte B", now), // same story, other feed
            new FeedItem("NFC-e: título diferente, mesmo link", "https://a.com/1", "Fonte B", now),       // same link, other title
            new FeedItem("Bolsa fecha em alta", "https://a.com/2", "Fonte A", now),                         // not about the reform
            new FeedItem("Notícia antiga de CT-e", "https://a.com/ja-salva", "Fonte A", now),              // URL already stored
            new FeedItem("TÍTULO JÁ VISTO sobre NF-e", "https://c.com/3", "Fonte C", now),                 // title already stored
        ]);

        var added = await _sut.RefreshAsync();

        Assert.Equal(1, added);
        var item = Assert.Single(_added);
        Assert.Equal("https://a.com/1", item.Url);
        Assert.Equal(["NFC-e", "IBS", "CBS"], item.TopicList);
        _repository.Verify(r => r.SaveChangesAsync(default), Times.Once);
    }

    [Fact]
    public async Task RefreshAsync_does_not_save_when_nothing_matches()
    {
        _feedClient.Setup(f => f.FetchAllAsync(default)).ReturnsAsync(
            [new FeedItem("Bolsa sobe 2%", "https://a.com/x", "Fonte", DateTime.UtcNow)]);

        Assert.Equal(0, await _sut.RefreshAsync());
        _repository.Verify(r => r.SaveChangesAsync(default), Times.Never);
    }

    [Fact]
    public async Task SearchAsync_clamps_paging_and_reports_total_pages()
    {
        var item = new RadarNewsItem("CT-e e IBS", "https://a.com/1", "Fonte", DateTime.UtcNow, ["CT-e"]);
        _repository.Setup(r => r.SearchAsync("ct-e", null, 50, 50, default))
            .ReturnsAsync(([item], 120));

        var page = await _sut.SearchAsync("  ct-e ", " ", page: 2, pageSize: 500);

        Assert.Equal(2, page.Page);
        Assert.Equal(50, page.PageSize);
        Assert.Equal(120, page.TotalItems);
        Assert.Equal(3, page.TotalPages);
        Assert.Equal("CT-e e IBS", Assert.Single(page.Items).Title);
    }

    [Fact]
    public async Task SearchAsync_treats_page_below_one_as_first_page()
    {
        _repository.Setup(r => r.SearchAsync(null, "NF-e", 0, 9, default))
            .ReturnsAsync((Array.Empty<RadarNewsItem>(), 0));

        var page = await _sut.SearchAsync(null, "NF-e", page: 0, pageSize: 9);

        Assert.Equal(1, page.Page);
        Assert.Equal(0, page.TotalPages);
        Assert.Empty(page.Items);
    }
}
