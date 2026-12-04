using System.Globalization;
using System.Net;
using System.Xml;
using System.Xml.Linq;

namespace Portfolio.Application.Radar;

/// <summary>
/// Parses RSS 2.0 (and, as a fallback, Atom) into <see cref="FeedItem"/>s.
/// Knows one Google News quirk: titles come as "Headline - Source", so the
/// trailing " - Source" is removed when it matches the item's &lt;source&gt;.
/// Broken items are skipped instead of failing the whole feed.
/// </summary>
public static class RssFeedParser
{
    private static readonly XNamespace Atom = "http://www.w3.org/2005/Atom";

    public static IReadOnlyList<FeedItem> Parse(string xml, string fallbackSource)
    {
        XDocument doc;
        try
        {
            doc = XDocument.Parse(xml, LoadOptions.None);
        }
        catch (XmlException)
        {
            return [];
        }

        var channelTitle = doc.Root?.Element("channel")?.Element("title")?.Value;
        var items = new List<FeedItem>();

        foreach (var item in doc.Descendants("item"))
        {
            var title = Clean(item.Element("title")?.Value);
            var link = item.Element("link")?.Value?.Trim();
            var source = Clean(item.Element("source")?.Value);
            if (string.IsNullOrEmpty(source))
            {
                source = Clean(channelTitle) is { Length: > 0 } ct ? ct : fallbackSource;
            }

            if (string.IsNullOrEmpty(title) || !IsHttpUrl(link))
            {
                continue;
            }

            var suffix = " - " + source;
            if (title.EndsWith(suffix, StringComparison.Ordinal) && title.Length > suffix.Length)
            {
                title = title[..^suffix.Length].Trim();
            }

            items.Add(new FeedItem(title, link!, source, ParseDate(item.Element("pubDate")?.Value)));
        }

        foreach (var entry in doc.Descendants(Atom + "entry"))
        {
            var title = Clean(entry.Element(Atom + "title")?.Value);
            var link = entry.Elements(Atom + "link").FirstOrDefault(l => (string?)l.Attribute("rel") is null or "alternate")?.Attribute("href")?.Value;
            if (string.IsNullOrEmpty(title) || !IsHttpUrl(link))
            {
                continue;
            }

            var date = entry.Element(Atom + "published")?.Value ?? entry.Element(Atom + "updated")?.Value;
            items.Add(new FeedItem(title, link!, fallbackSource, ParseDate(date)));
        }

        return items;
    }

    private static string Clean(string? text) =>
        string.IsNullOrWhiteSpace(text) ? string.Empty : WebUtility.HtmlDecode(text).Trim();

    private static bool IsHttpUrl(string? url) =>
        Uri.TryCreate(url, UriKind.Absolute, out var uri) && (uri.Scheme == Uri.UriSchemeHttps || uri.Scheme == Uri.UriSchemeHttp);

    private static DateTime ParseDate(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return DateTime.UtcNow;
        }

        // RFC 822 ("Thu, 03 Dec 2026 14:30:00 GMT"): drop the weekday, since
        // .NET rejects the whole date when a feed gets the weekday wrong.
        var comma = value.IndexOf(',');
        if (comma is > 0 and < 5)
        {
            value = value[(comma + 1)..];
        }

        if (DateTimeOffset.TryParse(value.Trim().Replace("GMT", "+0000").Replace("UTC", "+0000"), CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var parsed))
        {
            return parsed.UtcDateTime;
        }

        return DateTime.UtcNow;
    }
}
