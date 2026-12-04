namespace Portfolio.Infrastructure.Radar;

public class RadarOptions
{
    public const string SectionName = "Radar";

    /// <summary>Turns the background refresh on/off (off in tests).</summary>
    public bool Enabled { get; set; } = true;

    /// <summary>How often feeds are re-read while the API is awake.</summary>
    public double RefreshIntervalHours { get; set; } = 3;

    public List<RadarFeed> Feeds { get; set; } = [];
}

public class RadarFeed
{
    public string Name { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
}
