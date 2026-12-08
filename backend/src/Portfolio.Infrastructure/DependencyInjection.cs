using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Portfolio.Application.Radar;
using Portfolio.Infrastructure.Persistence;
using Portfolio.Infrastructure.Radar;

namespace Portfolio.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("Default")
            ?? throw new InvalidOperationException(
                "ConnectionStrings:Default nao configurada. Defina via 'dotnet user-secrets' (dev) " +
                "ou a variavel de ambiente ConnectionStrings__Default (prod).");

        services.AddDbContext<AppDbContext>(options => options.UseNpgsql(connectionString));

        services.Configure<RadarOptions>(configuration.GetSection(RadarOptions.SectionName));
        services.AddScoped<IRadarRepository, RadarRepository>();
        services.AddHttpClient<IRadarFeedClient, RadarFeedClient>(client =>
        {
            client.Timeout = TimeSpan.FromSeconds(20);
            client.DefaultRequestHeaders.UserAgent.ParseAdd("PortfolioRadar/1.0");
        });
        services.AddHostedService<RadarRefreshWorker>();

        return services;
    }
}
