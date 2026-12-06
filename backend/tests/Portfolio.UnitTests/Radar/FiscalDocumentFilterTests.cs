using Portfolio.Application.Radar;

namespace Portfolio.UnitTests.Radar;

public class FiscalDocumentFilterTests
{
    [Theory]
    [InlineData("Receita publica Nota Técnica com novos campos de IBS e CBS na NF-e", new[] { "NF-e", "Nota Técnica", "IBS", "CBS" })]
    [InlineData("NFS-e nacional passa a ser obrigatória para municípios", new[] { "NFS-e" })]
    [InlineData("Reforma tributária: o que muda no CT-e e no MDF-e", new[] { "CT-e", "MDF-e", "Reforma Tributária" })]
    [InlineData("NOTA TECNICA 2025.002 altera leiaute", new[] { "Nota Técnica" })]
    [InlineData("Empresas devem destacar IBS e CBS nos documentos fiscais em 2026", new[] { "Documentos fiscais", "IBS", "CBS" })]
    [InlineData("BP-e TM e BP-e TA ganham novos campos", new[] { "BP-e TM", "BP-e TA" })]
    [InlineData("BP-e: SEFAZ atualiza leiaute do bilhete de passagem", new[] { "BP-e" })]
    [InlineData("DC-e substitui declaração de conteúdo em papel", new[] { "DC-e" })]
    [InlineData("NFCom e GNRE: o que muda em 2026", new[] { "GNRE", "NFCom" })]
    [InlineData("Senado aprova regulamentação do IBS", new[] { "IBS", "Legislação" })]
    [InlineData("Comitê Gestor define transição do ISS para o IBS", new[] { "IBS", "Reforma Tributária", "ISS" })]
    [InlineData("LC nº 214 é regulamentada", new[] { "Reforma Tributária", "Legislação" })]
    [InlineData("Ajuste SINIEF 11/2026 muda prazos da NF-e", new[] { "NF-e", "Ajuste SINIEF", "Legislação" })]
    [InlineData("Ato COTEPE publica nova versão do manual", new[] { "Ato COTEPE", "Legislação" })]
    [InlineData("Decreto regulamenta a CBS", new[] { "CBS", "Legislação" })]
    [InlineData("Split payment: como vai funcionar o recolhimento", new[] { "Reforma Tributária" })]
    public void Match_returns_the_reform_and_fiscal_document_topics_in_the_headline(string title, string[] expected) =>
        Assert.Equal(expected, FiscalDocumentFilter.Match(title));

    [Theory]
    [InlineData("Dólar fecha em alta com cenário fiscal")]
    [InlineData("Prefeitura amplia prazo para pagar ISS")] // ISS alone isn't reform news
    [InlineData("Conheça a nova CTe-commerce startup")] // "cte" must be a whole word
    public void Match_ignores_headlines_that_are_not_about_the_reform_or_fiscal_documents(string title) =>
        Assert.Empty(FiscalDocumentFilter.Match(title));

    [Fact]
    public void Normalize_removes_accents_case_and_extra_spaces() =>
        Assert.Equal("nota tecnica da reforma", FiscalDocumentFilter.Normalize("  Nota  Técnica da REFORMA "));
}
