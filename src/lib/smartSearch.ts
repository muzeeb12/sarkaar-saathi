import { SMART_SEARCH_HI } from "@/data/smartSearchIndexHi";
import {
  SearchProvider,
  SmartSearchMatch,
  SmartSearchOptions,
  SmartSearchResponse,
  StructuredSearchProvider,
  detectSearchIntent,
  normalizeQueryTokens,
  structuredCitizenSearchCore,
} from "@/lib/smartSearchCore";

export type {
  SearchProvider,
  SmartSearchMatch,
  SmartSearchOptions,
  SmartSearchResponse,
};

export { StructuredSearchProvider, detectSearchIntent, normalizeQueryTokens };

export const defaultSearchProvider: SearchProvider =
  new StructuredSearchProvider();

export function structuredCitizenSearch(
  query: string,
  options: SmartSearchOptions = {}
): SmartSearchResponse {
  return structuredCitizenSearchCore(query, {
    ...options,
    hindiEntries: options.hindiEntries ?? SMART_SEARCH_HI,
  });
}
