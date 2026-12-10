namespace Portfolio.Application.Radar;

public sealed record RadarPageDto(
    IReadOnlyList<RadarNewsDto> Items,
    int Page,
    int PageSize,
    int TotalItems,
    int TotalPages);
