using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Radar;

namespace Portfolio.Api.Controllers;

/// <summary>Public "Radar da Reforma": latest news about the tax reform (IBS, CBS, ISS...) and its fiscal documents.</summary>
[ApiController]
[Route("api/radar")]
[AllowAnonymous]
public class RadarController : ControllerBase
{
    private readonly RadarService _radarService;

    public RadarController(RadarService radarService)
    {
        _radarService = radarService;
    }

    [HttpGet]
    [ResponseCache(Duration = 600, Location = ResponseCacheLocation.Any)]
    public async Task<ActionResult<IReadOnlyList<RadarNewsDto>>> GetLatest([FromQuery] int take = 12, CancellationToken ct = default) =>
        Ok(await _radarService.GetLatestAsync(take, ct));

    /// <summary>Full history, newest first, paged, with optional text search (title/source) and topic filter.</summary>
    [HttpGet("search")]
    [ResponseCache(Duration = 300, Location = ResponseCacheLocation.Any)]
    public async Task<ActionResult<RadarPageDto>> Search(
        [FromQuery] string? q,
        [FromQuery] string? topic,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 9,
        CancellationToken ct = default) =>
        Ok(await _radarService.SearchAsync(q, topic, page, pageSize, ct));

    /// <summary>Real totals for the indicators above the list.</summary>
    [HttpGet("stats")]
    [ResponseCache(Duration = 300, Location = ResponseCacheLocation.Any)]
    public async Task<ActionResult<RadarStatsDto>> Stats(CancellationToken ct = default) =>
        Ok(await _radarService.GetStatsAsync(ct));
}
