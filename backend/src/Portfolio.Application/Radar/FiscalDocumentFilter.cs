using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

namespace Portfolio.Application.Radar;

/// <summary>
/// Decides whether a headline is about fiscal documents (NF-e, NFS-e, CT-e,
/// Notas Técnicas...) and which topics it mentions. Matching is done on an
/// accent-free, lower-case copy of the title so "Nota Técnica", "nota
/// tecnica" and "NOTA TÉCNICA" all count.
/// </summary>
public static partial class FiscalDocumentFilter
{
    // Topic label -> patterns (already accent-free, lower-case). \b keeps
    // "cte" from matching inside other words.
    private static readonly (string Topic, Regex Pattern)[] Rules =
    [
        ("NF-e", new Regex(@"\bnf-?e(?![\w-])|\bnota fiscal eletronica\b|\bnotas fiscais eletronicas\b", RegexOptions.Compiled)),
        ("NFC-e", new Regex(@"\bnfc-?e(?![\w-])|\bnota fiscal de consumidor\b", RegexOptions.Compiled)),
        ("NFS-e", new Regex(@"\bnfs-?e(?![\w-])|\bnota fiscal de servico", RegexOptions.Compiled)),
        ("CT-e", new Regex(@"\bct-?e(?![\w-])|\bconhecimento de transporte eletronico\b", RegexOptions.Compiled)),
        ("MDF-e", new Regex(@"\bmdf-?e(?![\w-])", RegexOptions.Compiled)),
        ("GNRE", new Regex(@"\bgnre\b", RegexOptions.Compiled)),
        ("NFCom", new Regex(@"\bnfcom\b", RegexOptions.Compiled)),
        ("NF3e", new Regex(@"\bnf3-?e(?![\w-])", RegexOptions.Compiled)),
        ("BP-e", new Regex(@"\bbp-?e(?![\w-])", RegexOptions.Compiled)),
        ("Nota Técnica", new Regex(@"\bnotas? tecnicas?\b|\bnt ?20\d\d\.?\d{3}\b", RegexOptions.Compiled)),
        ("Documentos fiscais", new Regex(@"\bdocumentos? fisca(l|is)\b|\bdf-?e(?![\w-])|\bnotas? fisca(l|is)\b|\bdanfe\b", RegexOptions.Compiled)),
    ];

    // Reform context: counted as a topic, but never enough on its own.
    private static readonly Regex ReformPattern =
        new(@"\bibs\b|\bcbs\b|\bimposto seletivo\b|\breforma tributaria\b|\bsplit payment\b", RegexOptions.Compiled);

    /// <summary>Returns the matched topics, or an empty list if the headline isn't about fiscal documents.</summary>
    public static IReadOnlyList<string> Match(string title)
    {
        var text = Normalize(title);
        var topics = Rules.Where(r => r.Pattern.IsMatch(text)).Select(r => r.Topic).ToList();

        if (topics.Count == 0)
        {
            return [];
        }

        if (ReformPattern.IsMatch(text))
        {
            topics.Add("Reforma Tributária");
        }

        // "Documentos fiscais" is the generic bucket: drop it when a specific document was named.
        if (topics.Count > 1 && topics.Contains("Documentos fiscais") && topics.Any(t => t is not ("Documentos fiscais" or "Reforma Tributária" or "Nota Técnica")))
        {
            topics.Remove("Documentos fiscais");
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
