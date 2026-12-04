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
}
