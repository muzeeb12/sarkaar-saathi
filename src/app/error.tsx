"use client";

import { LocalizedError } from "@/components/StatusPagesClient";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <LocalizedError onReset={reset} />;
}
