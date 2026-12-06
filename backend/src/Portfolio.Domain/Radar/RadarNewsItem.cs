namespace Portfolio.Domain.Radar;

/// <summary>
/// A news link collected for the "Radar da Reforma" section: only the
/// headline, source, date and a link to the original article are kept
/// (never the article body), so the site just points readers to the source.
/// </summary>
public class RadarNewsItem
{
    public Guid Id { get; private set; }
    public string Title { get; private set; } = string.Empty;
    public string Url { get; private set; } = string.Empty;
    public string Source { get; private set; } = string.Empty;
    public DateTime PublishedAt { get; private set; }
    public DateTime CollectedAt { get; private set; }

    /// <summary>Fiscal-document topics matched in the headline, comma-separated (e.g. "NF-e,IBS/CBS").</summary>
    public string Topics { get; private set; } = string.Empty;

    private RadarNewsItem()
    {
        // EF Core materialization.
    }

    public RadarNewsItem(string title, string url, string source, DateTime publishedAt, IEnumerable<string> topics)
    {
        if (string.IsNullOrWhiteSpace(title))
        {
            throw new ArgumentException("O título da notícia é obrigatório.", nameof(title));
        }

        if (string.IsNullOrWhiteSpace(url))
        {
            throw new ArgumentException("O link da notícia é obrigatório.", nameof(url));
        }

        Id = Guid.NewGuid();
        Title = title.Trim();
        Url = url.Trim();
        Source = string.IsNullOrWhiteSpace(source) ? "Fonte desconhecida" : source.Trim();
        PublishedAt = DateTime.SpecifyKind(publishedAt, DateTimeKind.Utc);
        CollectedAt = DateTime.UtcNow;
        Topics = string.Join(',', topics.Distinct());
    }

    /// <summary>Replaces the topics (used when the classification rules change).</summary>
    public bool UpdateTopics(IEnumerable<string> topics)
    {
        var joined = string.Join(',', topics.Distinct());
        if (joined == Topics)
        {
            return false;
        }

        Topics = joined;
        return true;
    }

    public IReadOnlyList<string> TopicList =>
        Topics.Length == 0 ? [] : Topics.Split(',');
}
