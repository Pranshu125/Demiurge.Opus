import { PROJECTS, STUDIO_PROFILE } from "@/data/projects";
import type {
  ConciergeIntent,
  ProjectDomain,
  ProjectRecommendation,
  ProjectRecord,
} from "@/lib/concierge/types";

export type { ConciergeIntent };

export interface MatchFilters {
  domain?: ProjectDomain | "all";
  stack?: string | null;
  liveOnly?: boolean;
}

export interface MatchResult {
  query: string;
  normalizedQuery: string;
  tokens: string[];
  intent: ConciergeIntent;
  appliedFilters: {
    domain?: string;
    stack?: string;
    liveOnly?: boolean;
  };
  items: ProjectRecommendation[];
  matchedProjects: ProjectRecord[];
}

const STOP_WORDS = new Set([
  "a",
  "about",
  "all",
  "an",
  "and",
  "any",
  "are",
  "architecture",
  "as",
  "at",
  "be",
  "built",
  "by",
  "can",
  "compare",
  "comparison",
  "describe",
  "did",
  "do",
  "does",
  "explain",
  "find",
  "for",
  "from",
  "give",
  "has",
  "have",
  "how",
  "i",
  "in",
  "into",
  "is",
  "it",
  "its",
  "list",
  "me",
  "more",
  "of",
  "on",
  "or",
  "overview",
  "portfolio",
  "pranshu",
  "demiurge",
  "opus",
  "demiurge.opus",
  "demiurge-opus",
  "project",
  "projects",
  "repo",
  "repos",
  "repository",
  "repositories",
  "show",
  "stack",
  "summary",
  "system",
  "systems",
  "tell",
  "that",
  "the",
  "their",
  "these",
  "this",
  "those",
  "to",
  "use",
  "used",
  "uses",
  "using",
  "versus",
  "vs",
  "what",
  "which",
  "who",
  "with",
  "work",
  "works",
  "you",
  "your",
]);

const SYNONYM_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bj\.a\.r\.v\.i\.s\.?\b/g, "jarvis"],
  [/\bf\.r\.i\.d\.a\.y\.?\b/g, "friday"],
  [/\bfast\s+api\b/g, "fastapi"],
  [/\bnext\s*js\b/g, "next.js"],
  [/\bnextjs\b/g, "next.js"],
  [/\breact\s*19\b/g, "react-19"],
  [/\bthree\s*js\b/g, "threejs"],
  [/\bthree\.js\b/g, "threejs"],
  [/\bnode\s*js\b/g, "node.js"],
  [/\bnodejs\b/g, "node.js"],
  [/\bfull[\s-]+stack\b/g, "full-stack"],
  [/\btailwind\s*css\b/g, "tailwind"],
  [/\bweb\s*gl\b/g, "webgl"],
  [/\bcan\s*bus\b/g, "can-bus"],
  [/\blinear\s+regression\b/g, "linear-regression"],
  [/\bmachine\s+learning\b/g, "machine-learning"],
  [/\bcomputer\s+vision\b/g, "computer-vision"],
  [/\bhand\s+tracking\b/g, "hand-tracking"],
  [/\bai\s+os\b/g, "ai-os"],
  [/\bts\b/g, "typescript"],
  [/\bpy\b/g, "python"],
  [/\bjs\b/g, "javascript"],
  [/\bhosted\b/g, "live"],
  [/\bdeployed\b/g, "live"],
  [/\bproduction\b/g, "live"],
  [/\bvercel\b/g, "vercel"],
  [/\bml\b/g, "machine-learning"],
  [/\bcv\b/g, "computer-vision"],
];

const STACK_KEYWORDS = new Set([
  "python",
  "fastapi",
  "javascript",
  "typescript",
  "java",
  "react",
  "react-19",
  "next.js",
  "node.js",
  "tailwind",
  "webgl",
  "threejs",
  "onnx",
  "opencv",
  "yolov8",
  "chromadb",
  "sqlite",
  "gemini",
  "groq",
  "ollama",
  "firebase",
  "pwa",
  "express",
  "vite",
  "maplibre",
  "websockets",
  "csv",
  "cli",
  "multithreading",
  "python-can",
  "can-bus",
  "open311",
]);

const DOMAIN_HINTS: Array<{ domain: ProjectDomain; terms: string[] }> = [
  {
    domain: "ai-agents",
    terms: [
      "ai-agents",
      "agent",
      "agents",
      "jarvis",
      "friday",
      "civicgram",
      "ollama",
      "assistant",
      "copilot",
      "ai-os",
    ],
  },
  {
    domain: "full-stack",
    terms: [
      "full-stack",
      "pwa",
      "streaming",
      "library",
      "music",
      "theater",
      "ebook",
      "manga",
      "3d",
      "webgl",
      "threejs",
    ],
  },
  {
    domain: "backend-api",
    terms: [
      "backend-api",
      "backend",
      "api",
      "edtech",
      "syllabus",
      "exammind",
      "webcal",
      "pdf",
      "groq",
    ],
  },
  {
    domain: "systems-cli",
    terms: [
      "systems-cli",
      "cli",
      "terminal",
      "command-line",
      "banking",
      "ledger",
      "finance",
      "concurrency",
      "multithreading",
    ],
  },
  {
    domain: "data-ml",
    terms: [
      "data-ml",
      "computer-vision",
      "machine-learning",
      "onnx",
      "yolov8",
      "automotive",
      "cabinsense",
      "regression",
      "linear-regression",
      "forecast",
      "euro-ncap",
    ],
  },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWholeTerm(haystack: string, term: string): boolean {
  if (!term) return false;
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(term)}($|[^a-z0-9])`, "i");
  return pattern.test(haystack);
}

export function normalizeConciergeQuery(raw: string): string {
  let normalized = raw.toLowerCase().trim();
  for (const [pattern, replacement] of SYNONYM_REPLACEMENTS) {
    normalized = normalized.replace(pattern, replacement);
  }
  return normalized.replace(/[^\w.\-+/\s]/g, " ").replace(/\s+/g, " ").trim();
}

function tokenize(normalizedQuery: string): string[] {
  const parts = normalizedQuery.split(/\s+/).filter(Boolean);
  const tokens: string[] = [];
  const seen = new Set<string>();
  for (const part of parts) {
    const cleaned = part.replace(/^\.+|\.+$/g, "");
    if (!cleaned || STOP_WORDS.has(cleaned) || seen.has(cleaned)) {
      continue;
    }
    seen.add(cleaned);
    tokens.push(cleaned);
  }
  return tokens;
}

function detectDomain(tokens: string[], normalizedQuery: string): ProjectDomain | undefined {
  for (const hint of DOMAIN_HINTS) {
    for (const term of hint.terms) {
      if (tokens.includes(term) || hasWholeTerm(normalizedQuery, term)) {
        return hint.domain;
      }
    }
  }
  return undefined;
}

function findDirectProjectMatches(
  normalizedQuery: string,
  tokens: string[],
  projects: ProjectRecord[]
): ProjectRecord[] {
  const matched: ProjectRecord[] = [];
  for (const project of projects) {
    const candidates = [
      project.slug.toLowerCase(),
      project.repoName.toLowerCase(),
      project.displayTitle.toLowerCase(),
      ...project.aliases.map((a) => normalizeConciergeQuery(a)),
    ];
    const hasHit = candidates.some(
      (candidate) =>
        candidate.length >= 3 &&
        (tokens.includes(candidate) || hasWholeTerm(normalizedQuery, candidate))
    );
    if (hasHit) {
      matched.push(project);
    }
  }
  return matched;
}

function scoreProject(
  project: ProjectRecord,
  tokens: string[],
  normalizedQuery: string,
  liveIntent: boolean,
  focusSlug?: string,
  filters?: MatchFilters
): { score: number; matchedTokens: string[] } {
  let score = 0;
  const matchedTokens = new Set<string>();

  const titleNorm = normalizeConciergeQuery(project.displayTitle);
  const repoNorm = normalizeConciergeQuery(project.repoName);
  const slugNorm = project.slug.toLowerCase();
  const aliasNorms = project.aliases.map((a) => normalizeConciergeQuery(a));
  const keywordNorms = project.keywords.map((k) => normalizeConciergeQuery(k));
  const stackNorms = project.techStack.map((t) => normalizeConciergeQuery(t));
  const languageNorms = Object.keys(project.languages).map((l) => normalizeConciergeQuery(l));
  const primaryLangNorm = normalizeConciergeQuery(project.primaryLanguage);
  const categoryNorm = normalizeConciergeQuery(project.category);
  const domainNorm = project.domain.toLowerCase();
  const bodyNorm = normalizeConciergeQuery(
    `${project.tagline} ${project.description} ${project.architecturePattern} ${project.architectureDataFlow} ${project.architectureHighlights.join(" ")}`
  );

  if (focusSlug && project.slug === focusSlug) {
    score += 120;
    matchedTokens.add(project.slug);
  }

  for (const alias of [slugNorm, repoNorm, titleNorm, ...aliasNorms]) {
    if (alias.length >= 3 && hasWholeTerm(normalizedQuery, alias)) {
      score += 90;
      matchedTokens.add(alias);
    }
  }

  for (const token of tokens) {
    if (
      token === slugNorm ||
      token === titleNorm ||
      token === repoNorm ||
      aliasNorms.includes(token)
    ) {
      score += 80;
      matchedTokens.add(token);
      continue;
    }
    if (stackNorms.some((s) => s === token || hasWholeTerm(s, token))) {
      score += 42;
      matchedTokens.add(token);
    }
    if (primaryLangNorm === token || languageNorms.includes(token)) {
      score += 36;
      matchedTokens.add(token);
    }
    if (keywordNorms.some((k) => k === token || hasWholeTerm(k, token))) {
      score += 32;
      matchedTokens.add(token);
    }
    if (hasWholeTerm(categoryNorm, token) || domainNorm === token) {
      score += 24;
      matchedTokens.add(token);
    }
    if (hasWholeTerm(bodyNorm, token)) {
      score += 14;
      matchedTokens.add(token);
    }
  }

  if (filters?.domain && filters.domain !== "all" && project.domain === filters.domain) {
    score += 48;
    matchedTokens.add(filters.domain);
  }

  if (filters?.stack) {
    const stackNorm = normalizeConciergeQuery(filters.stack);
    if (
      stackNorms.some((s) => s === stackNorm || hasWholeTerm(s, stackNorm)) ||
      primaryLangNorm === stackNorm
    ) {
      score += 46;
      matchedTokens.add(filters.stack);
    }
  }

  if (liveIntent) {
    if (project.liveUrl) {
      score += 55;
      matchedTokens.add("live");
    } else {
      score -= 10;
    }
  }

  if (score > 0) {
    score += project.score * 0.15;
    if (project.tier === "flagship") {
      score += 4;
    }
  }

  return {
    score: Math.round(score * 10) / 10,
    matchedTokens: Array.from(matchedTokens),
  };
}

function toRecommendation(
  project: ProjectRecord,
  matchedTokens: string[],
  matchScore: number
): ProjectRecommendation {
  return {
    slug: project.slug,
    name: project.displayTitle,
    tagline: project.tagline,
    domain: project.domain,
    status: project.status,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    matchedTokens,
    score: project.score,
    matchScore,
    stack: project.techStack,
    architectureSummary: project.architecturePattern,
    dataFlow: project.architectureDataFlow,
  };
}

export function matchProjects(
  query: string,
  projects: ProjectRecord[] = PROJECTS,
  focusSlug?: string,
  filters?: MatchFilters
): MatchResult {
  const normalizedQuery = normalizeConciergeQuery(query);
  const tokens = tokenize(normalizedQuery);

  const activeDomain =
    filters?.domain && filters.domain !== "all" ? filters.domain : undefined;
  const activeStack = filters?.stack ? normalizeConciergeQuery(filters.stack) : undefined;
  const liveOnlyFilter = Boolean(filters?.liveOnly);

  let pool = projects;
  if (liveOnlyFilter) {
    pool = pool.filter((p) => Boolean(p.liveUrl));
  }
  if (activeDomain) {
    const domainPool = pool.filter((p) => p.domain === activeDomain);
    if (domainPool.length > 0) {
      pool = domainPool;
    }
  }
  if (activeStack) {
    const stackPool = pool.filter(
      (p) =>
        p.techStack.some(
          (t) =>
            normalizeConciergeQuery(t) === activeStack ||
            hasWholeTerm(normalizeConciergeQuery(t), activeStack)
        ) || normalizeConciergeQuery(p.primaryLanguage) === activeStack
    );
    if (stackPool.length > 0) {
      pool = stackPool;
    }
  }

  const isCompare =
    /\b(compare|comparison|vs|versus|difference|between)\b/.test(normalizedQuery);
  const isLive =
    liveOnlyFilter ||
    /\b(live|vercel|url|urls|online|app|apps|pwa|website|websites|deployment|deployments)\b/.test(
      normalizedQuery
    );
  const isOverview =
    tokens.length === 0 ||
    /\b(overview|summary|all|everything|catalog|introduce|who is)\b/.test(normalizedQuery);

  const directMatches = findDirectProjectMatches(normalizedQuery, tokens, pool);
  const matchedStackTokens = [
    ...tokens.filter((t) => STACK_KEYWORDS.has(t)),
    ...(activeStack ? [activeStack] : []),
  ];
  const detectedDomain = activeDomain ?? detectDomain(tokens, normalizedQuery);

  let intent: ConciergeIntent = "overview";
  if (isCompare && (directMatches.length >= 2 || tokens.length >= 2)) {
    intent = "architecture-compare";
  } else if (directMatches.length === 1 && !isLive && matchedStackTokens.length === 0) {
    intent = "project-lookup";
  } else if (focusSlug && tokens.length <= 4 && directMatches.length <= 1) {
    intent = "project-lookup";
  } else if (isLive && directMatches.length === 0) {
    intent = "live-filter";
  } else if (matchedStackTokens.length > 0) {
    intent = "stack-filter";
  } else if (detectedDomain) {
    intent = "domain-filter";
  } else if (directMatches.length > 0) {
    intent = directMatches.length > 1 ? "architecture-compare" : "project-lookup";
  } else if (isOverview) {
    intent = "overview";
  } else {
    intent = "domain-filter";
  }

  const scored = pool
    .map((project) => {
      const result = scoreProject(
        project,
        tokens,
        normalizedQuery,
        isLive,
        focusSlug,
        filters
      );
      return {
        project,
        matchScore: result.score,
        matchedTokens: result.matchedTokens,
      };
    })
    .filter((entry) => entry.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore || b.project.score - a.project.score);

  let selected = scored;
  if (selected.length === 0) {
    const fallbackProjects = isLive
      ? pool.filter((p) => Boolean(p.liveUrl))
      : pool.filter((p) => p.tier === "flagship").slice(0, 4);
    const effectiveFallback = fallbackProjects.length > 0 ? fallbackProjects : pool.slice(0, 4);
    selected = effectiveFallback.map((project) => ({
      project,
      matchScore: project.score,
      matchedTokens: isLive ? ["live"] : ["flagship"],
    }));
  } else if (intent === "live-filter") {
    const liveMatches = selected.filter((entry) => Boolean(entry.project.liveUrl));
    if (liveMatches.length > 0) {
      selected = liveMatches;
    }
  }

  const limit = intent === "project-lookup" ? 3 : intent === "overview" ? 4 : 5;
  const topEntries = selected.slice(0, limit);

  return {
    query,
    normalizedQuery,
    tokens,
    intent,
    appliedFilters: {
      ...(detectedDomain ? { domain: detectedDomain } : {}),
      ...(matchedStackTokens.length > 0
        ? { stack: Array.from(new Set(matchedStackTokens)).join(", ") }
        : {}),
      ...(liveOnlyFilter || intent === "live-filter" ? { liveOnly: true } : {}),
    },
    items: topEntries.map((e) => toRecommendation(e.project, e.matchedTokens, e.matchScore)),
    matchedProjects: topEntries.map((e) => e.project),
  };
}

export function buildDeterministicNarrative(query: string, matchResult: MatchResult): string {
  const { intent, matchedProjects, appliedFilters } = matchResult;
  const primary = matchedProjects[0];

  if (!primary) {
    return `${STUDIO_PROFILE.brandName} indexes ${PROJECTS.length} curated builds by ${STUDIO_PROFILE.name} (${STUDIO_PROFILE.login}): ${STUDIO_PROFILE.totalFlagshipCount} flagship architectures and ${STUDIO_PROFILE.totalCliCount} CLI utilities, with ${STUDIO_PROFILE.liveApps.length} live Vercel deployments.`;
  }

  if (intent === "overview") {
    const liveList = STUDIO_PROFILE.liveApps
      .map((app) => `${app.name} (${app.url})`)
      .join(", ");
    const flagshipLines = matchedProjects
      .slice(0, 4)
      .map(
        (p) =>
          `- **${p.displayTitle}** [${p.status}, Score ${p.score.toFixed(1)}]: ${p.tagline} Architecture: ${p.architecturePattern}.`
      )
      .join("\n");

    return [
      `Demiurge.Opus showcases ${PROJECTS.length} engineered repositories by ${STUDIO_PROFILE.name} (${STUDIO_PROFILE.degree}, ${STUDIO_PROFILE.academicYears}): ${STUDIO_PROFILE.totalFlagshipCount} flagship systems and ${STUDIO_PROFILE.totalCliCount} CLI utilities.`,
      "",
      `Live Vercel deployments (${STUDIO_PROFILE.liveApps.length}): ${liveList}.`,
      "",
      "Top Flagship Systems:",
      flagshipLines,
    ].join("\n");
  }

  if (intent === "live-filter") {
    const liveProjects = matchedProjects.filter((p) => Boolean(p.liveUrl));
    const lines = (liveProjects.length > 0 ? liveProjects : matchedProjects).map(
      (p) =>
        `- **${p.displayTitle}** (${p.category}): ${p.liveUrl ?? p.githubUrl} — ${p.architecturePattern}. Stack: ${p.techStack.slice(0, 5).join(", ")}.`
    );
    return [
      `Found ${liveProjects.length} live production deployments hosted on Vercel:`,
      "",
      ...lines,
    ].join("\n");
  }

  if (intent === "architecture-compare" && matchedProjects.length >= 2) {
    const compared = matchedProjects.slice(0, 3);
    const blocks = compared.map((p) =>
      [
        `### ${p.displayTitle} (${p.status} | Score ${p.score.toFixed(1)})`,
        `- **Pattern:** ${p.architecturePattern}`,
        `- **Data Flow:** ${p.architectureDataFlow}`,
        `- **Core Stack:** ${p.techStack.join(", ")}`,
        `- **Key Strength:** ${p.architectureHighlights[0] ?? p.tagline}`,
      ].join("\n")
    );
    return [
      `Architectural comparison across ${compared.map((p) => p.displayTitle).join(" vs. ")}:`,
      "",
      ...blocks,
    ].join("\n\n");
  }

  if (intent === "project-lookup") {
    const highlights = primary.architectureHighlights
      .slice(0, 3)
      .map((h) => `- ${h}`)
      .join("\n");
    const deploymentLine = primary.liveUrl
      ? `Live Deployment: ${primary.liveUrl}`
      : `Repository: ${primary.githubUrl}`;

    return [
      `**${primary.displayTitle}** — ${primary.category} (${primary.status}, Composite Score ${primary.score.toFixed(1)}/100)`,
      "",
      primary.description,
      "",
      `**Architecture Pattern:** ${primary.architecturePattern}`,
      `**Data Flow:** ${primary.architectureDataFlow}`,
      "",
      "**Key Engineering Highlights:**",
      highlights,
      "",
      `**Stack:** ${primary.techStack.join(", ")} | ${deploymentLine}`,
    ].join("\n");
  }

  const filterParts: string[] = [];
  if (appliedFilters.stack) {
    filterParts.push(`stack (${appliedFilters.stack})`);
  }
  if (appliedFilters.domain) {
    filterParts.push(`domain (${appliedFilters.domain})`);
  }
  const filterNote =
    filterParts.length > 0 ? ` matching ${filterParts.join(" and ")}` : ` for "${query.trim()}"`;

  const matchLines = matchedProjects.map(
    (p) =>
      `- **${p.displayTitle}** (${p.status}, Score ${p.score.toFixed(1)}): ${p.architecturePattern}. Data flow: ${p.architectureDataFlow}`
  );

  return [
    `Identified ${matchedProjects.length} Demiurge.Opus systems${filterNote}:`,
    "",
    ...matchLines,
    "",
    `Primary recommendation: **${primary.displayTitle}** (${primary.techStack.slice(0, 6).join(", ")}).`,
  ].join("\n");
}
