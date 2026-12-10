import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import {
  Language,
  SmartSearchEntry,
  SmartSearchHiTranslation,
} from "@/types/portal";

export function resolveLocalizedSearchEntry(
  entry: SmartSearchEntry,
  language: Language,
  hiOverride?: SmartSearchHiTranslation
): {
  docName: string;
  title: string;
  description: string;
  categoryLabel: string;
} {
  if (language === "te") {
    return {
      docName: entry.docNameTe,
      title: entry.titleTe,
      description: entry.descriptionTe,
      categoryLabel: entry.categoryLabelTe,
    };
  }

  if (language === "hi") {
    if (hiOverride) {
      return {
        docName: hiOverride.docNameHi,
        title: hiOverride.titleHi,
        description: hiOverride.descriptionHi,
        categoryLabel: hiOverride.categoryLabelHi,
      };
    }

    if (entry.kind === "document") {
      const docSummary = getDocumentSummaryBySlug(entry.docSlug);
      if (docSummary) {
        return {
          docName: docSummary.nameHi ?? docSummary.name,
          title: `${docSummary.nameHi ?? docSummary.name} — संपूर्ण गाइड`,
          description: docSummary.shortDescriptionHi ?? docSummary.shortDescription,
          categoryLabel:
            docSummary.slug === "land-records"
              ? "डाउनलोड / अभिलेख"
              : "आवेदन / पूरा गाइड",
        };
      }
    }
  }

  return {
    docName: entry.docName,
    title: entry.title,
    description: entry.description,
    categoryLabel: entry.categoryLabel,
  };
}
