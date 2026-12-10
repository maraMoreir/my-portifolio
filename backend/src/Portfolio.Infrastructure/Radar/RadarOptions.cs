namespace Portfolio.Infrastructure.Radar;

public class RadarOptions
{
    public const string SectionName = "Radar";

    public bool Enabled { get; set; } = true;

    public double RefreshIntervalHours { get; set; } = 3;

    public List<RadarFeed> Feeds { get; set; } = [];
}

public class RadarFeed
{
    public string Name { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
}
