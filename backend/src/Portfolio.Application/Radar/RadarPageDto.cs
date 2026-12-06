namespace Portfolio.Application.Radar;

/// <summary>One page of Radar news plus what the UI needs to draw the page numbers.</summary>
public sealed record RadarPageDto(
    IReadOnlyList<RadarNewsDto> Items,
    int Page,
    int PageSize,
    int TotalItems,
    int TotalPages);
