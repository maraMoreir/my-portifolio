using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Radar;

namespace Portfolio.Api.Controllers;

/// <summary>Public "Radar da Reforma": latest news about the tax reform (IBS, CBS, ISS...) and its fiscal documents.</summary>
[ApiController]
[Route("api/radar")]
public class RadarController : ControllerBase
{
    private readonly RadarService _radarService;

    public RadarController(RadarService radarService)
    {
        _radarService = radarService;
    }

    [HttpGet]
    [ResponseCache(Duration = 600, Location = ResponseCacheLocation.Any)]
    public async Task<ActionResult<IReadOnlyList<RadarNewsDto>>> GetLatest([FromQuery] int take = 12, CancellationToken cancellationToken = default) =>
        Ok(await _radarService.GetLatestAsync(take, cancellationToken));

    [HttpGet("search")]
    [ResponseCache(Duration = 300, Location = ResponseCacheLocation.Any)]
    public async Task<ActionResult<RadarPageDto>> Search(
        [FromQuery(Name = "q")] string? search,
        [FromQuery] string? topic,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 9,
        CancellationToken cancellationToken = default) =>
        Ok(await _radarService.SearchAsync(search, topic, page, pageSize, cancellationToken));

    [HttpGet("stats")]
    [ResponseCache(Duration = 300, Location = ResponseCacheLocation.Any)]
    public async Task<ActionResult<RadarStatsDto>> Stats(CancellationToken cancellationToken = default) =>
        Ok(await _radarService.GetStatsAsync(cancellationToken));
}
