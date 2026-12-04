namespace Portfolio.Application.Radar;

/// <summary>One raw entry read from an RSS feed, before keyword filtering.</summary>
public sealed record FeedItem(string Title, string Url, string Source, DateTime PublishedAt);
