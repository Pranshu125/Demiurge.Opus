"use client";

import { Sparkles } from "lucide-react";
import { openConciergeWithQuery } from "@/lib/format";

interface AskConciergeButtonProps {
  projectTitle: string;
  slug?: string;
  query?: string;
}

export function AskConciergeButton({
  projectTitle,
  slug,
  query,
}: AskConciergeButtonProps) {
  function handleClick() {
    openConciergeWithQuery(
      query ?? `Explain the architecture and data flow of ${projectTitle}`,
      slug
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full border border-[#ff6b2b]/45 bg-[#ff6b2b]/15 px-4 py-2 text-xs font-medium text-[#ffd0ba] transition-colors hover:bg-[#ff6b2b]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b2b]/70"
    >
      <Sparkles className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
      <span>Ask Concierge about {projectTitle}</span>
    </button>
  );
}
