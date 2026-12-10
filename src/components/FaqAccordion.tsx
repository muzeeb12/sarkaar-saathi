"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { DocumentFAQ } from "@/types/portal";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";

interface FaqAccordionProps {
  items: DocumentFAQ[];
  idPrefix: string;
  variant?: "default" | "compact";
}

export function FaqAccordion({
  items,
  idPrefix,
  variant = "default",
}: FaqAccordionProps) {
  const { language } = usePortal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className={variant === "compact" ? "space-y-2.5" : "space-y-3"}>
      {items.map((faq, idx) => {
        const isOpen = openFaq === idx;
        const buttonId = `${idPrefix}-btn-${idx}`;
        const panelId = `${idPrefix}-panel-${idx}`;
        const question = pickLocalized(language, faq.question, faq.questionTe, faq.questionHi);
        const answer = pickLocalized(language, faq.answer, faq.answerTe, faq.answerHi);

        return (
          <div
            key={faq.question}
            className={`border border-slate-200 bg-[#F8FAFC] overflow-hidden ${
              variant === "compact" ? "rounded-xl" : "rounded-2xl"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              className={`flex w-full items-center justify-between gap-4 text-left font-bold text-[#0B1F3A] hover:bg-slate-100/70 transition cursor-pointer ${
                variant === "compact"
                  ? "px-4 py-3.5 text-sm"
                  : "px-5 py-4 text-sm sm:text-base"
              }`}
            >
              <span>{question}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 text-slate-600 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`border-t border-slate-200/80 bg-white text-sm leading-relaxed text-slate-700 ${
                  variant === "compact" ? "px-4 py-3" : "px-5 py-4"
                }`}
              >
                {answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
