"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ProjectConcierge = dynamic(
  () => import("./ProjectConcierge").then((mod) => mod.ProjectConcierge),
  { ssr: false }
);

export function ProjectConciergeLoader() {
  const [mounted, setMounted] = useState(false);
  const [initialOpen, setInitialOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState<string | undefined>(undefined);
  const [initialFocusSlug, setInitialFocusSlug] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (mounted) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setInitialOpen(true);
        setMounted(true);
      }
    };

    const onOpen = (event: Event) => {
      const detail = (
        event as CustomEvent<{ query?: string; focusSlug?: string }>
      ).detail;
      setInitialQuery(detail?.query?.trim());
      setInitialFocusSlug(detail?.focusSlug?.trim());
      setInitialOpen(true);
      setMounted(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("demiurge-opus:open-concierge", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("demiurge-opus:open-concierge", onOpen);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <ProjectConcierge
      defaultOpen={initialOpen}
      initialQuery={initialQuery}
      initialFocusSlug={initialFocusSlug}
    />
  );
}
