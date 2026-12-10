import { describe, expect, it } from "vitest";
import { CATEGORIES } from "@/data/categories";
import { CHECKLIST_TEMPLATES } from "@/data/checklists";
import {
  CHECKLIST_DEPT_HI,
  CHECKLIST_LABELS_HI,
  CHECKLIST_STATE_NOTE_HI,
  getChecklistStateNoteHi,
} from "@/data/checklistsHi";
import { DOCUMENTS } from "@/data/documents";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { DOCUMENT_LIFECYCLES } from "@/data/documentUpdates";
import { DOCUMENT_LIFECYCLES_HI } from "@/data/documentUpdatesHi";
import { LIFE_EVENTS } from "@/data/lifeEvents";
import { OFFICES } from "@/data/offices";
import {
  OFFICE_DISTRICT_HI,
  OFFICE_MANDAL_HI,
  OFFICE_TEXT_HI,
  OFFICE_TYPE_HI,
} from "@/data/officesHi";
import { GENERAL_FAQS, OFFICIAL_PORTALS } from "@/data/portalsAndFaqs";
import { SCHEME_CATEGORIES, SCHEMES, getSchemeBySlug } from "@/data/schemes";
import { SCHEME_CATEGORIES_HI, SCHEMES_HI } from "@/data/schemesHi";
import { UI_COPY } from "@/data/translations";
import { UPDATE_UI_COPY } from "@/data/updateTranslations";
import { runSaathiAssistant } from "@/lib/ai/saathiService";
import { buildCitizenJourney } from "@/lib/journeyEngine";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";
import { evaluateSchemeEligibility } from "@/lib/schemeMatcher";
import { structuredCitizenSearch } from "@/lib/smartSearch";
import { POST as saathiPost } from "@/app/api/saathi-ai/route";

describe("Complete Hindi (हिन्दी) language coverage", () => {
  it("provides full UI and Update Explorer copy dictionaries for hi", () => {
    expect(UI_COPY.hi).toBeDefined();
    expect(UI_COPY.hi.nav.assistant).toBeTruthy();
    expect(UI_COPY.hi.nav.journey).toBeTruthy();
    expect(UI_COPY.hi.nav.schemes).toBeTruthy();
    expect(UI_COPY.hi.nav.updates).toBeTruthy();
    expect(UI_COPY.hi.hero.heading).toMatch(/[\u0900-\u097F]/);

    expect(UPDATE_UI_COPY.hi).toBeDefined();
    expect(UPDATE_UI_COPY.hi.explorer.permissionLabels["Not Permitted"]).toMatch(
      /[\u0900-\u097F]/
    );
    expect(UPDATE_UI_COPY.hi.smartSearch.popularSuggestions.length).toBeGreaterThan(0);
  });

  it("translates all 10 categories, 9 life events, 8 portals, 5 FAQs, and 18 summaries", () => {
    expect(CATEGORIES).toHaveLength(10);
    for (const c of CATEGORIES) {
      expect(c.nameHi).toBeTruthy();
      expect(c.descriptionHi).toBeTruthy();
    }

    expect(LIFE_EVENTS).toHaveLength(9);
    for (const ev of LIFE_EVENTS) {
      expect(ev.titleHi).toBeTruthy();
      expect(ev.subtitleHi).toBeTruthy();
      expect(ev.descriptionHi).toBeTruthy();
      expect(ev.additionalServicesHi?.length).toBe(ev.additionalServices.length);
    }

    for (const p of OFFICIAL_PORTALS) {
      expect(p.categoryHi).toBeTruthy();
      expect(p.descriptionHi).toBeTruthy();
    }
    for (const faq of GENERAL_FAQS) {
      expect(faq.questionHi).toBeTruthy();
      expect(faq.answerHi).toBeTruthy();
    }

    expect(DOCUMENT_SUMMARIES).toHaveLength(18);
    for (const s of DOCUMENT_SUMMARIES) {
      expect(s.nameHi).toBeTruthy();
      expect(s.shortDescriptionHi).toBeTruthy();
      expect(s.categoryLabelHi).toBeTruthy();
      expect(s.issuingAuthorityHi).toBeTruthy();
    }
  });

  it("translates all 18 full document guides with matching section parity", () => {
    expect(DOCUMENTS).toHaveLength(18);
    for (const doc of DOCUMENTS) {
      expect(doc.hi, `Missing Hindi guide for ${doc.slug}`).toBeDefined();
      expect(doc.nameHi).toBeTruthy();
      expect(doc.hi?.whatIsIt.length).toBeGreaterThan(15);
      expect(doc.hi?.whyRequired).toHaveLength(doc.whyRequired.length);
      expect(doc.hi?.whoIsEligible).toHaveLength(doc.whoIsEligible.length);
      expect(doc.hi?.whereToApply).toHaveLength(doc.whereToApply.length);
      expect(doc.hi?.requiredDocuments).toHaveLength(doc.requiredDocuments.length);
      expect(doc.hi?.originalsToCarry).toHaveLength(doc.originalsToCarry.length);
      expect(doc.hi?.applicationProcedure).toHaveLength(
        doc.applicationProcedure.length
      );
      expect(doc.hi?.faqs).toHaveLength(doc.faqs.length);
    }
  });

  it("translates all 18 Document Lifecycle & Update Explorer bundles completely", () => {
    const slugs = Object.keys(DOCUMENT_LIFECYCLES);
    expect(slugs).toHaveLength(18);
    for (const slug of slugs) {
      const enBundle = DOCUMENT_LIFECYCLES[slug];
      const hiBundle = DOCUMENT_LIFECYCLES_HI[slug];
      expect(hiBundle, `Missing lifecycle Hindi bundle for ${slug}`).toBeDefined();

      for (const op of enBundle.operations) {
        const hiOp = hiBundle.operations[op.id];
        expect(hiOp, `Missing op ${slug}.${op.id}`).toBeDefined();
        expect(hiOp.title).toBeTruthy();
        expect(hiOp.summary).toBeTruthy();
        expect(hiOp.feeNote).toBeTruthy();
        expect(hiOp.timelineNote).toBeTruthy();
      }

      for (const opt of enBundle.updateOptions) {
        const hiOpt = hiBundle.updateOptions[opt.id];
        expect(hiOpt, `Missing updateOption ${slug}.${opt.id}`).toBeDefined();
        expect(hiOpt.title).toBeTruthy();
        expect(hiOpt.shortTag).toBeTruthy();
        expect(hiOpt.eligibility).toHaveLength(opt.eligibility.length);
        expect(hiOpt.requiredDocuments).toHaveLength(opt.requiredDocuments.length);
        expect(hiOpt.steps).toHaveLength(opt.steps.length);
        expect(hiOpt.fees).toBeTruthy();
        expect(hiOpt.processingTime).toBeTruthy();
        expect(hiOpt.maxPermittedUpdates).toBeTruthy();
        expect(hiOpt.waitingPeriod).toBeTruthy();
        expect(hiOpt.lifetimeOrTimeRestrictions).toBeTruthy();
        expect(hiOpt.exceptionsAndSpecialConditions).toBeTruthy();
      }
    }
  });

  it("translates all checklist templates, departments, state notes, and sample offices", () => {
    expect(CHECKLIST_TEMPLATES).toHaveLength(18);
    for (const tpl of CHECKLIST_TEMPLATES) {
      expect(CHECKLIST_DEPT_HI[tpl.docSlug]).toBeTruthy();
      expect(CHECKLIST_STATE_NOTE_HI[tpl.docSlug]).toBeTruthy();
      expect(getChecklistStateNoteHi(tpl.docSlug, "Maharashtra")).not.toMatch(
        /AP MeeSeva/i
      );
      for (const item of [
        ...tpl.requiredDocs,
        ...tpl.supportingDocs,
        ...tpl.originalsToCarry,
      ]) {
        expect(
          CHECKLIST_LABELS_HI[item.id],
          `Missing Hindi label for checklist item ${item.id}`
        ).toBeTruthy();
      }
    }

    expect(OFFICES).toHaveLength(12);
    for (const office of OFFICES) {
      expect(OFFICE_TYPE_HI[office.type]).toBeTruthy();
      expect(OFFICE_DISTRICT_HI[office.district]).toBeTruthy();
      expect(OFFICE_MANDAL_HI[office.mandal]).toBeTruthy();
      const hiOffice = OFFICE_TEXT_HI[office.id];
      expect(hiOffice, `Missing Hindi office text for ${office.id}`).toBeDefined();
      expect(hiOffice.services).toHaveLength(office.services.length);
    }
  });

  it("translates all 17 schemes, 10 scheme categories, and scheme matcher output", () => {
    expect(SCHEME_CATEGORIES).toHaveLength(10);
    for (const cat of SCHEME_CATEGORIES) {
      expect(SCHEME_CATEGORIES_HI[cat.slug].name).toBeTruthy();
      expect(SCHEME_CATEGORIES_HI[cat.slug].description).toBeTruthy();
    }

    expect(SCHEMES).toHaveLength(17);
    for (const scheme of SCHEMES) {
      const hi = SCHEMES_HI[scheme.slug];
      expect(hi, `Missing Hindi scheme translation for ${scheme.slug}`).toBeDefined();
      expect(hi.benefits).toHaveLength(scheme.benefits.length);
      expect(hi.eligibilityCriteria).toHaveLength(scheme.eligibilityCriteria.length);
      expect(hi.requiredDocuments).toHaveLength(scheme.requiredDocuments.length);
      expect(hi.applicationProcedure).toHaveLength(
        scheme.applicationProcedure.length
      );
    }

    const match = evaluateSchemeEligibility(getSchemeBySlug("pm-kisan")!, {
      state: "Andhra Pradesh",
      ageBand: "41-59",
      occupation: "farmer",
      isStudent: "no",
      incomeBand: "low-under-3l",
    });
    expect(match.satisfiedConditionsHi?.length).toBeGreaterThan(0);
    expect(match.needsConfirmationHi?.length).toBeGreaterThan(0);
    expect(match.whyRelevantHi).toMatch(/[\u0900-\u097F]/);
  });

  it("supports Hindi smart search queries cleanly", () => {
    const res = structuredCitizenSearch("आधार में पता बदलना है", { limit: 5 });
    expect(res.blocked).toBe(false);
    expect(res.detectedIntent).toBe("update");
    expect(res.matches[0]?.entry.docSlug).toBe("aadhaar-card");

    const panLost = structuredCitizenSearch("पैन कार्ड खो गया है", { limit: 5 });
    expect(panLost.matches.some((m) => m.entry.docSlug === "pan-card")).toBe(true);
  });

  it("answers Hindi queries in Saathi AI, generates 7-step Hindi journeys, and refuses PII safely in Hindi", async () => {
    const knowledge = retrieveVerifiedKnowledge(
      "क्या मैं आधार में अपना पता बदल सकता हूँ?",
      [],
      "hi"
    );
    expect(knowledge.supported).toBe(true);
    expect(knowledge.document?.slug).toBe("aadhaar-card");
    expect(knowledge.updateOption?.id).toBe("address");

    const journey = buildCitizenJourney(
      knowledge,
      "मुझे अपने आधार कार्ड का पता अपडेट करना है।"
    );
    expect(journey).toBeDefined();
    expect(journey?.steps).toHaveLength(7);
    expect(journey?.serviceTitleHi).toMatch(/आधार/);
    for (const step of journey!.steps) {
      expect(step.titleHi).toBeTruthy();
      expect(step.explanationHi).toBeTruthy();
      expect(step.detailsHi?.length).toBeGreaterThan(0);
    }

    const aiReply = await runSaathiAssistant({
      message: "क्या मैं आधार में अपना पता बदल सकता हूँ?",
      language: "hi",
    });
    expect(aiReply.language).toBe("hi");
    expect(aiReply.verificationStatus).toBe("mixed");
    expect(aiReply.answer).toMatch(/[\u0900-\u097F]/);
    expect(aiReply.sources[0]?.url).toContain("uidai.gov.in");

    const photoReply = await runSaathiAssistant({
      message: "क्या मैं आधार में अपनी फोटो बदल सकता हूँ?",
      language: "hi",
    });
    expect(photoReply.language).toBe("hi");
    expect(photoReply.verificationStatus).toBe("verified");

    // Scheme question in Hindi
    const schemeReply = await runSaathiAssistant({
      message: "किसानों के लिए सरकारी योजना बताएं",
      language: "hi",
    });
    expect(schemeReply.language).toBe("hi");
    expect(schemeReply.identifiedSchemeSlugs?.length).toBeGreaterThan(0);
    expect(schemeReply.answer).toMatch(/PM-KISAN/);

    // API POST with PII refusal in Hindi
    const res = await saathiPost(
      new Request("http://localhost:3000/api/saathi-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.210",
        },
        body: JSON.stringify({
          message: "मेरा आधार नंबर 1234 5678 9012 है",
          language: "hi",
        }),
      })
    );
    expect(res.status).toBe(400);
    const body = (await res.json()) as { error?: string };
    expect(body.error).toMatch(/आधार/);
  });
});
