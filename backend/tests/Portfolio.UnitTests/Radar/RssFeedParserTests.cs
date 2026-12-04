using Portfolio.Application.Radar;

namespace Portfolio.UnitTests.Radar;

public class RssFeedParserTests
{
    private const string GoogleNewsSample = """
        <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
        <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
          <channel>
            <title>"reforma tributária" NF-e - Google Notícias</title>
            <item>
              <title>Nova Nota Técnica traz IBS e CBS na NF-e - Contábeis</title>
              <link>https://news.google.com/rss/articles/CBMiAbc?oc=5</link>
              <pubDate>Wed, 03 Dec 2026 14:30:00 GMT</pubDate>
              <description>&lt;a href="https://example.com"&gt;Nova Nota Técnica&lt;/a&gt;</description>
              <source url="https://www.contabeis.com.br">Contábeis</source>
            </item>
            <item>
              <title>Item sem link</title>
            </item>
            <item>
              <title>Link inválido</title>
              <link>javascript:alert(1)</link>
            </item>
          </channel>
        </rss>
        """;

    [Fact]
    public void Parse_reads_google_news_items_and_strips_the_source_suffix()
    {
        var items = RssFeedParser.Parse(GoogleNewsSample, "fallback");

        var item = Assert.Single(items);
        Assert.Equal("Nova Nota Técnica traz IBS e CBS na NF-e", item.Title);
        Assert.Equal("https://news.google.com/rss/articles/CBMiAbc?oc=5", item.Url);
        Assert.Equal("Contábeis", item.Source);
        Assert.Equal(new DateTime(2026, 12, 3, 14, 30, 0, DateTimeKind.Utc), item.PublishedAt);
    }

    [Fact]
    public void Parse_reads_atom_entries_with_the_fallback_source()
    {
        const string atom = """
            <feed xmlns="http://www.w3.org/2005/Atom">
              <entry>
                <title>NFS-e Nacional: novo leiaute</title>
                <link href="https://example.gov.br/noticia/1" />
                <updated>2026-11-30T10:00:00Z</updated>
              </entry>
            </feed>
            """;

        var item = Assert.Single(RssFeedParser.Parse(atom, "Portal"));
        Assert.Equal("Portal", item.Source);
        Assert.Equal("https://example.gov.br/noticia/1", item.Url);
    }

    [Fact]
    public void Parse_returns_nothing_for_invalid_xml() =>
        Assert.Empty(RssFeedParser.Parse("<html>erro</html", "x"));
}
