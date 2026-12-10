import { CORE_DOCUMENT_UPDATES } from "@/data/documentUpdatesCore";
import { OTHER_DOCUMENT_UPDATES } from "@/data/documentUpdatesOther";
import { DocumentLifecycleBundle, DocumentUpdateOption } from "@/types/portal";

export const DOCUMENT_LIFECYCLES: Record<string, DocumentLifecycleBundle> = {
  ...CORE_DOCUMENT_UPDATES,
  ...OTHER_DOCUMENT_UPDATES,
};

export function getDocumentLifecycleBySlug(
  slug: string
): DocumentLifecycleBundle | undefined {
  return DOCUMENT_LIFECYCLES[slug];
}

export interface UpdateOptionSummary {
  docSlug: string;
  update: DocumentUpdateOption;
}

export function getAllUpdateOptionsSummary(): UpdateOptionSummary[] {
  return Object.entries(DOCUMENT_LIFECYCLES).flatMap(([docSlug, bundle]) =>
    bundle.updateOptions.map((update) => ({ docSlug, update }))
  );
}
