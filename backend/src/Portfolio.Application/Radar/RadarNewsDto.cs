namespace Portfolio.Application.Radar;

public sealed record RadarNewsDto(
    Guid Id,
    string Title,
    string Url,
    string Source,
    DateTime PublishedAt,
    IReadOnlyList<string> Topics);
