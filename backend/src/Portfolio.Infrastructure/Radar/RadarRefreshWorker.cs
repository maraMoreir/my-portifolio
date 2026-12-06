using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Portfolio.Application.Radar;

namespace Portfolio.Infrastructure.Radar;

/// <summary>
/// Re-reads the feeds on startup and then every RefreshIntervalHours. On
/// Render's free tier the process sleeps when idle, so "on startup" is what
/// actually runs most often: the first visit (or the GitHub Actions ping)
/// wakes the API and triggers a refresh.
/// </summary>
public class RadarRefreshWorker : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly RadarOptions _options;
    private readonly ILogger<RadarRefreshWorker> _logger;

    public RadarRefreshWorker(IServiceScopeFactory scopeFactory, IOptions<RadarOptions> options, ILogger<RadarRefreshWorker> logger)
    {
        _scopeFactory = scopeFactory;
        _options = options.Value;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        if (!_options.Enabled || _options.Feeds.Count == 0)
        {
            return;
        }

        await ReclassifyStoredNewsAsync(stoppingToken);

        var interval = TimeSpan.FromHours(Math.Max(0.25, _options.RefreshIntervalHours));
        using var timer = new PeriodicTimer(interval);

        do
        {
            try
            {
                using var scope = _scopeFactory.CreateScope();
                var service = scope.ServiceProvider.GetRequiredService<RadarService>();
                var added = await service.RefreshAsync(stoppingToken);
                _logger.LogInformation("Radar: {Added} notícias novas.", added);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                return;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Radar: falha ao atualizar as notícias.");
            }
        }
        while (await timer.WaitForNextTickAsync(stoppingToken));
    }

    /// <summary>Once per start: applies the current topic rules to news already stored.</summary>
    private async Task ReclassifyStoredNewsAsync(CancellationToken stoppingToken)
    {
        try
        {
            using var scope = _scopeFactory.CreateScope();
            var service = scope.ServiceProvider.GetRequiredService<RadarService>();
            var changed = await service.ReclassifyAsync(stoppingToken);
            _logger.LogInformation("Radar: {Changed} notícias reclassificadas.", changed);
        }
        catch (Exception ex) when (!stoppingToken.IsCancellationRequested)
        {
            _logger.LogError(ex, "Radar: falha ao reclassificar as notícias.");
        }
    }
}
