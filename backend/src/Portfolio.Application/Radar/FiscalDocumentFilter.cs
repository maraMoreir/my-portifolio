using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

namespace Portfolio.Application.Radar;

/// <summary>
/// Decides whether a headline is about the tax reform (IBS, CBS, ISS...) or
/// its fiscal documents (NF-e, CT-e, BP-e, DC-e, Notas Técnicas...) and which
/// topics it mentions. Matching is done on an
/// accent-free, lower-case copy of the title so "Nota Técnica", "nota
/// tecnica" and "NOTA TÉCNICA" all count.
/// </summary>
public static partial class FiscalDocumentFilter
{
    // Fiscal documents: topic label -> pattern (text is already accent-free
    // and lower-case). The (?![\w-]) tail keeps "cte" from matching inside
    // words like "cte-commerce".
    private static readonly (string Topic, Regex Pattern)[] DocumentRules =
    [
        ("NF-e", new Regex(@"\bnf-?e(?![\w-])|\bnota fiscal eletronica\b|\bnotas fiscais eletronicas\b", RegexOptions.Compiled)),
        ("NFC-e", new Regex(@"\bnfc-?e(?![\w-])|\bnota fiscal de consumidor\b", RegexOptions.Compiled)),
        ("NFS-e", new Regex(@"\bnfs-?e(?![\w-])|\bnota fiscal de servico", RegexOptions.Compiled)),
        ("CT-e", new Regex(@"\bct-?e(?![\w-])|\bconhecimento de transporte eletronico\b", RegexOptions.Compiled)),
        ("MDF-e", new Regex(@"\bmdf-?e(?![\w-])|\bmanifesto eletronico de documentos fiscais\b", RegexOptions.Compiled)),
        ("GNRE", new Regex(@"\bgnre\b|\bguia nacional de recolhimento\b", RegexOptions.Compiled)),
        ("NFCom", new Regex(@"\bnfcom\b|\bnota fiscal fatura de servicos? de comunicacao\b", RegexOptions.Compiled)),
        ("NF3e", new Regex(@"\bnf3-?e(?![\w-])|\bnota fiscal de energia eletrica\b", RegexOptions.Compiled)),
        ("BP-e TM", new Regex(@"\bbp-?e[ -]?tm\b", RegexOptions.Compiled)),
        ("BP-e TA", new Regex(@"\bbp-?e[ -]?ta\b", RegexOptions.Compiled)),
        ("BP-e", new Regex(@"\bbp-?e(?![\w-])(?![ -]?t[am]\b)|\bbilhete de passagem eletronico\b", RegexOptions.Compiled)),
        ("DC-e", new Regex(@"\bdc-?e(?![\w-])|\bdeclaracao de conteudo eletronica\b", RegexOptions.Compiled)),
        ("Nota Técnica", new Regex(@"\bnotas? tecnicas?\b|\bnt ?20\d\d\.?\d{3}\b", RegexOptions.Compiled)),
        ("Ajuste SINIEF", new Regex(@"\bajustes? sinief\b", RegexOptions.Compiled)),
        ("Ato COTEPE", new Regex(@"\batos? cotepe\b", RegexOptions.Compiled)),
        ("Documentos fiscais", new Regex(@"\bdocumentos? fisca(l|is)\b|\bdf-?e(?![\w-])|\bnotas? fisca(l|is)\b|\bdanfe\b", RegexOptions.Compiled)),
    ];

    // Tax reform: any of these is enough on its own.
    private static readonly (string Topic, Regex Pattern)[] ReformRules =
    [
        ("IBS", new Regex(@"\bibs\b|\bimposto sobre bens e servicos\b", RegexOptions.Compiled)),
        ("CBS", new Regex(@"\bcbs\b|\bcontribuicao sobre bens e servicos\b", RegexOptions.Compiled)),
        ("Imposto Seletivo", new Regex(@"\bimposto seletivo\b", RegexOptions.Compiled)),
        ("Reforma Tributária", new Regex(@"\breforma tributaria\b|\bsplit payment\b|\bcomite gestor\b|\b(lc|lei complementar|plp) (n[oº°]\.? ?)?(214|108)\b", RegexOptions.Compiled)),
    ];

    // ISS is tagged, but only counts when the headline is also about the
    // reform or a fiscal document (plain municipal ISS news is left out).
    private static readonly Regex IssPattern = new(@"\biss(qn)?\b", RegexOptions.Compiled);

    // Legislation is tagged too, but like ISS only on headlines already in scope.
    private static readonly Regex LegislationPattern = new(
        @"\b(lei|leis|lc|plp|decreto|portaria|instrucao normativa|in rfb|resolucao|medida provisoria|regulamenta\w*|sancion\w*|convenio icms)\b",
        RegexOptions.Compiled);

    private static readonly HashSet<string> GenericDocumentTopics = ["Documentos fiscais", "Nota Técnica", "Ajuste SINIEF", "Ato COTEPE"];

    /// <summary>Returns the matched topics, or an empty list if the headline isn't about the reform or fiscal documents.</summary>
    public static IReadOnlyList<string> Match(string title)
    {
        var text = Normalize(title);
        var documents = DocumentRules.Where(r => r.Pattern.IsMatch(text)).Select(r => r.Topic).ToList();
        var reform = ReformRules.Where(r => r.Pattern.IsMatch(text)).Select(r => r.Topic).ToList();

        if (documents.Count == 0 && reform.Count == 0)
        {
            return [];
        }

        // "Documentos fiscais" is the generic bucket: drop it when a specific document was named.
        if (documents.Contains("Documentos fiscais") && documents.Any(t => !GenericDocumentTopics.Contains(t)))
        {
            documents.Remove("Documentos fiscais");
        }

        var topics = documents.Concat(reform).ToList();
        if (IssPattern.IsMatch(text))
        {
            topics.Add("ISS");
        }

        if (LegislationPattern.IsMatch(text) || topics.Contains("Ajuste SINIEF") || topics.Contains("Ato COTEPE"))
        {
            topics.Add("Legislação");
        }

        return topics;
    }

    /// <summary>Lower-case, accent-free, single-spaced — also used to dedup headlines.</summary>
    public static string Normalize(string text)
    {
        var decomposed = text.Normalize(NormalizationForm.FormD);
        var builder = new StringBuilder(decomposed.Length);
        foreach (var c in decomposed)
        {
            if (CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)
            {
                builder.Append(c);
            }
        }

        return Whitespace().Replace(builder.ToString().Normalize(NormalizationForm.FormC).ToLowerInvariant(), " ").Trim();
    }

    [GeneratedRegex(@"\s+")]
    private static partial Regex Whitespace();
}
