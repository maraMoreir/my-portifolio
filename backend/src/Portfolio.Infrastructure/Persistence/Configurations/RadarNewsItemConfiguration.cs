using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Portfolio.Domain.Radar;

namespace Portfolio.Infrastructure.Persistence.Configurations;

public class RadarNewsItemConfiguration : IEntityTypeConfiguration<RadarNewsItem>
{
    public void Configure(EntityTypeBuilder<RadarNewsItem> builder)
    {
        builder.ToTable("RadarNews");
        builder.HasKey(news => news.Id);
        builder.Property(news => news.Title).HasMaxLength(500).IsRequired();
        builder.Property(news => news.Url).HasMaxLength(2048).IsRequired();
        builder.Property(news => news.Source).HasMaxLength(200).IsRequired();
        builder.Property(news => news.Topics).HasMaxLength(300).IsRequired();
        builder.Ignore(news => news.TopicList);

        builder.HasIndex(news => news.Url).IsUnique();
        builder.HasIndex(news => news.PublishedAt);
    }
}
