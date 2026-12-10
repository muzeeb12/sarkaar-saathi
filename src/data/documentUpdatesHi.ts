import {
  resolveLocalizedOperationFields,
  resolveLocalizedUpdateOptionFields,
} from "@/lib/documentUpdatesLocalization";
import {
  DocumentLifecycleHiBundle,
  DocumentUpdateOption,
  Language,
  LifecycleOperation,
  LifecycleOperationHi,
  UpdateOptionHi,
} from "@/types/portal";
import { CORE_DOCUMENT_UPDATES_HI } from "./documentUpdatesHiCore";
import { OTHER_DOCUMENT_UPDATES_HI } from "./documentUpdatesHiOther";

export type {
  DocumentLifecycleHiBundle,
  LifecycleOperationHi,
  UpdateOptionHi,
};

export const DOCUMENT_LIFECYCLES_HI: Record<string, DocumentLifecycleHiBundle> = {
  ...CORE_DOCUMENT_UPDATES_HI,
  ...OTHER_DOCUMENT_UPDATES_HI,
};

export function getLifecycleOperationHi(
  docSlug: string,
  operationId: string
): LifecycleOperationHi | undefined {
  return DOCUMENT_LIFECYCLES_HI[docSlug]?.operations[operationId];
}

export function getUpdateOptionHi(
  docSlug: string,
  optionId: string
): UpdateOptionHi | undefined {
  return DOCUMENT_LIFECYCLES_HI[docSlug]?.updateOptions[optionId];
}

export function getLocalizedOperationFields(
  docSlug: string,
  op: LifecycleOperation,
  language: Language
) {
  return resolveLocalizedOperationFields(
    op,
    language,
    getLifecycleOperationHi(docSlug, op.id)
  );
}

export function getLocalizedUpdateOptionFields(
  docSlug: string,
  opt: DocumentUpdateOption,
  language: Language
) {
  return resolveLocalizedUpdateOptionFields(
    opt,
    language,
    getUpdateOptionHi(docSlug, opt.id)
  );
}
