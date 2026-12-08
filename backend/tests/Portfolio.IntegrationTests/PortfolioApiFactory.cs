using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Portfolio.Infrastructure.Persistence;

namespace Portfolio.IntegrationTests;

/// <summary>
/// Boots the real Program.cs pipeline (controllers, middleware, CORS) against an in-memory SQLite database instead of SQL
/// Server, so integration tests exercise actual HTTP + EF Core behavior
/// without needing a real database server. Config that Program.cs reads
/// eagerly (connection string) is supplied via environment
/// variables set before the host builds, since WebApplicationFactory's own
/// ConfigureAppConfiguration hook runs too late for that.
/// </summary>
public class PortfolioApiFactory : WebApplicationFactory<Program>
{
    private readonly SqliteConnection _connection = new("DataSource=:memory:");

    public PortfolioApiFactory()
    {
        _connection.Open();

        Environment.SetEnvironmentVariable("ConnectionStrings__Default", "Data Source=unused-overridden-in-tests");
        Environment.SetEnvironmentVariable("Cors__AllowedOrigins__0", "http://localhost:5173");
        // No outbound calls to news feeds during tests.
        Environment.SetEnvironmentVariable("Radar__Enabled", "false");
    }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");

        builder.ConfigureServices(services =>
        {
            // AddDbContext composes its provider configuration additively via
            // IDbContextOptionsConfiguration<T> — Program.cs already added a
            // SqlServer one. Removing only DbContextOptions<AppDbContext>
            // leaves that behind, and EF then sees two providers configured
            // on the same context and throws. Both must go before Sqlite is
            // registered fresh.
            var toRemove = services
                .Where(d => d.ServiceType == typeof(DbContextOptions<AppDbContext>)
                    || (d.ServiceType.IsGenericType
                        && d.ServiceType.GetGenericTypeDefinition() == typeof(IDbContextOptionsConfiguration<>)
                        && d.ServiceType.GenericTypeArguments[0] == typeof(AppDbContext)))
                .ToList();

            foreach (var descriptor in toRemove)
            {
                services.Remove(descriptor);
            }

            services.AddDbContext<AppDbContext>(options => options.UseSqlite(_connection));

            using var provider = services.BuildServiceProvider();
            using var scope = provider.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            db.Database.EnsureCreated();
        });
    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);
        if (disposing)
        {
            _connection.Dispose();
        }
    }
}
