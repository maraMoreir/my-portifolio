using Portfolio.Application.Radar;

namespace Portfolio.UnitTests.Radar;

public class FiscalDocumentFilterTests
{
    [Theory]
    [InlineData("Receita publica Nota Técnica com novos campos de IBS e CBS na NF-e", new[] { "NF-e", "Nota Técnica", "Reforma Tributária" })]
    [InlineData("NFS-e nacional passa a ser obrigatória para municípios", new[] { "NFS-e" })]
    [InlineData("Reforma tributária: o que muda no CT-e e no MDF-e", new[] { "CT-e", "MDF-e", "Reforma Tributária" })]
    [InlineData("NOTA TECNICA 2025.002 altera leiaute", new[] { "Nota Técnica" })]
    [InlineData("Empresas devem destacar IBS e CBS nos documentos fiscais em 2026", new[] { "Documentos fiscais", "Reforma Tributária" })]
    public void Match_returns_the_fiscal_document_topics_in_the_headline(string title, string[] expected) =>
        Assert.Equal(expected, FiscalDocumentFilter.Match(title));

    [Theory]
    [InlineData("Reforma tributária: Senado aprova regulamentação do IBS")]
    [InlineData("Dólar fecha em alta com cenário fiscal")]
    [InlineData("Conheça a nova CTe-commerce startup")] // "cte" must be a whole word
    public void Match_ignores_headlines_that_are_not_about_fiscal_documents(string title) =>
        Assert.Empty(FiscalDocumentFilter.Match(title));

    [Fact]
    public void Normalize_removes_accents_case_and_extra_spaces() =>
        Assert.Equal("nota tecnica da reforma", FiscalDocumentFilter.Normalize("  Nota  Técnica da REFORMA "));
}
