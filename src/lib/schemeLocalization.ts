import { pickLocalized } from "@/lib/i18n";
import { Language } from "@/types/portal";
import {
  GovernmentScheme,
  SchemeCategoryHi,
  SchemeCategoryMeta,
  SchemeHiTranslation,
} from "@/types/schemes";

export function resolveLocalizedSchemeCategory(
  category: SchemeCategoryMeta,
  language: Language,
  hi?: SchemeCategoryHi
): { name: string; description: string } {
  return {
    name: pickLocalized(language, category.name, category.nameTe, hi?.name),
    description: pickLocalized(
      language,
      category.description,
      category.descriptionTe,
      hi?.description
    ),
  };
}

export function resolveLocalizedScheme(
  scheme: GovernmentScheme,
  language: Language,
  hi?: SchemeHiTranslation
) {
  return {
    name: pickLocalized(language, scheme.name, scheme.nameTe, hi?.name),
    description: pickLocalized(
      language,
      scheme.description,
      scheme.descriptionTe,
      hi?.description
    ),
    stateName: scheme.stateName
      ? pickLocalized(
          language,
          scheme.stateName,
          scheme.stateNameTe,
          hi?.stateName
        )
      : undefined,
    department: pickLocalized(
      language,
      scheme.department,
      scheme.departmentTe,
      hi?.department
    ),
    targetBeneficiaries: pickLocalized(
      language,
      scheme.targetBeneficiaries,
      scheme.targetBeneficiariesTe,
      hi?.targetBeneficiaries
    ),
    eligibilityCriteria: pickLocalized(
      language,
      scheme.eligibilityCriteria,
      scheme.eligibilityCriteriaTe,
      hi?.eligibilityCriteria
    ),
    benefits: pickLocalized(
      language,
      scheme.benefits,
      scheme.benefitsTe,
      hi?.benefits
    ),
    requiredDocuments: scheme.requiredDocuments.map((d, idx) => ({
      ...d,
      localizedName: pickLocalized(
        language,
        d.name,
        d.nameTe,
        hi?.requiredDocuments[idx]
      ),
    })),
    applicationProcedure: pickLocalized(
      language,
      scheme.applicationProcedure,
      scheme.applicationProcedureTe,
      hi?.applicationProcedure
    ),
    actionPortalLabel: pickLocalized(
      language,
      scheme.actionPortalLabel,
      scheme.actionPortalLabelTe,
      hi?.actionPortalLabel
    ),
    infoPortalLabel: pickLocalized(
      language,
      scheme.infoPortalLabel,
      scheme.infoPortalLabelTe,
      hi?.infoPortalLabel
    ),
    additionalOfficialLinks: scheme.additionalOfficialLinks?.map((link, idx) => ({
      ...link,
      localizedLabel: pickLocalized(
        language,
        link.label,
        link.labelTe,
        hi?.additionalOfficialLinks?.[idx]
      ),
    })),
    verificationNote: pickLocalized(
      language,
      scheme.verificationNote,
      scheme.verificationNoteTe,
      hi?.verificationNote
    ),
    outdatedWarning: scheme.outdatedWarning
      ? pickLocalized(
          language,
          scheme.outdatedWarning,
          scheme.outdatedWarningTe,
          hi?.outdatedWarning
        )
      : undefined,
  };
}
