"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";

const SEARCH_BRIDGE_EVENT = "sarkaar-saathi-search-change";

let nextRouterSearch: string | null = null;

function notifySearchSubscribers(normalizedSearch: string) {
  if (nextRouterSearch === normalizedSearch) return;
  nextRouterSearch = normalizedSearch;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SEARCH_BRIDGE_EVENT));
  }
}

/**
 * Null-rendering bridge mounted inside a small `<Suspense fallback={null}>`
 * boundary so Next.js App Router query-string transitions (such as `<Link href="...?doc=...">`)
 * update `useLocationSearch` reactively without disabling SSR for page content.
 */
export function NextSearchParamsBridge() {
  const searchParams = useSearchParams();
  const queryString = searchParams ? searchParams.toString() : "";
  const formatted = queryString ? `?${queryString}` : "";

  useEffect(() => {
    notifySearchSubscribers(formatted);
  }, [formatted]);

  return null;
}

function subscribeToLocation(callback: () => void) {
  const handlePopState = () => {
    // Clear Next.js bridge cache on browser Back/Forward so snapshot reads live window.location.search immediately
    nextRouterSearch = null;
    callback();
  };
  window.addEventListener("popstate", handlePopState);
  window.addEventListener(SEARCH_BRIDGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", handlePopState);
    window.removeEventListener(SEARCH_BRIDGE_EVENT, callback);
  };
}

function getLocationSearchSnapshot(): string {
  if (nextRouterSearch !== null) {
    return nextRouterSearch;
  }
  return typeof window !== "undefined" ? window.location.search : "";
}

/**
 * Reactively reads the current URL query string (`?key=val`), combining
 * Next.js App Router `useSearchParams` transitions with `popstate` and safe
 * SSR / Vitest jsdom fallbacks.
 */
export function useLocationSearch(): string {
  return useSyncExternalStore(
    subscribeToLocation,
    getLocationSearchSnapshot,
    () => ""
  );
}

/**
 * Extracts a single named query parameter from the current URL query string.
 */
export function useQueryParam(key: string): string | null {
  const search = useLocationSearch();
  return new URLSearchParams(search).get(key);
}
