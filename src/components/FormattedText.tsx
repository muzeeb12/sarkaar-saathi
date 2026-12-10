"use client";

import React from "react";

/**
 * Safely renders multi-line citizen guidance text supporting lightweight
 * `**bold**` spans without `dangerouslySetInnerHTML`.
 */
export function FormattedText({
  text,
  className = "space-y-1.5 text-sm leading-relaxed",
}: {
  text: string;
  className?: string;
}) {
  const lines = text.split("\n");
  return (
    <div className={className}>
      {lines.map((line, lineIdx) => {
        if (!line.trim()) {
          return <div key={lineIdx} className="h-1" aria-hidden="true" />;
        }
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lineIdx} className="break-words">
            {parts.map((part, partIdx) => {
              if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
                return (
                  <strong key={partIdx} className="font-bold text-[#0B1F3A]">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={partIdx}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}
