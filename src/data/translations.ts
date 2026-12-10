import { UI_COPY_CORE, type UIStrings } from "@/data/translationsCore";
import { UI_COPY_HI } from "@/data/translationsHi";
import { Language } from "@/types/portal";

export { UI_COPY_CORE, type UIStrings };

export const UI_COPY: Record<Language, UIStrings> = {
  ...UI_COPY_CORE,
  hi: UI_COPY_HI,
};
