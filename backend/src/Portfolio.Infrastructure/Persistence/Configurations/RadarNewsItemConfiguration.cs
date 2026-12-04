using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Portfolio.Domain.Radar;

namespace Portfolio.Infrastructure.Persistence.Configurations;

public class RadarNewsItemConfiguration : IEntityTypeConfiguration<RadarNewsItem>
{
    public void Configure(EntityTypeBuilder<RadarNewsItem> builder)
    {
        builder.ToTable("RadarNews");
        builder.HasKey(n => n.Id);
        builder.Property(n => n.Title).HasMaxLength(500).IsRequired();
        builder.Property(n => n.Url).HasMaxLength(2048).IsRequired();
        builder.Property(n => n.Source).HasMaxLength(200).IsRequired();
        builder.Property(n => n.Topics).HasMaxLength(300).IsRequired();
        builder.Ignore(n => n.TopicList);

        builder.HasIndex(n => n.Url).IsUnique();
        builder.HasIndex(n => n.PublishedAt);
    }
}
