// Simple colourful illustrations for grammar topics. Pure SVG: no files to upload.
export type GrammarTopic = "conjunction" | "compound" | "prefix" | "irregular" | "clause";

export const TOPIC_LABELS: Record<GrammarTopic, string> = {
  conjunction: "Conjunctions",
  compound: "Compound words",
  prefix: "Prefixes",
  irregular: "Irregular verbs",
  clause: "Clauses",
};

export default function GrammarIcon({ topic, size = 64 }: { topic: GrammarTopic; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    role: "img" as const,
    "aria-label": TOPIC_LABELS[topic],
  };

  switch (topic) {
    case "conjunction":
      return (
        <svg {...common}>
          <rect x="3" y="16" width="20" height="32" rx="7" fill="#60a5fa" />
          <rect x="41" y="16" width="20" height="32" rx="7" fill="#fb923c" />
          <circle cx="32" cy="32" r="11" fill="#fde047" stroke="#facc15" strokeWidth="2" />
          <path d="M26.5 32h11M32 26.5v11" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "compound":
      return (
        <svg {...common}>
          <circle cx="23" cy="32" r="17" fill="#fbbf24" opacity="0.92" />
          <circle cx="41" cy="32" r="17" fill="#f472b6" opacity="0.82" />
          <path d="M32 21c4 3 4 19 0 22-4-3-4-19 0-22z" fill="#fb7185" opacity="0.9" />
        </svg>
      );
    case "prefix":
      return (
        <svg {...common}>
          <rect x="2" y="21" width="18" height="22" rx="6" fill="#f472b6" />
          <text x="11" y="36" fontSize="12" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
            un
          </text>
          <rect x="23" y="21" width="39" height="22" rx="6" fill="#34d399" />
          <text x="42.5" y="36" fontSize="11" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
            happy
          </text>
        </svg>
      );
    case "irregular":
      return (
        <svg {...common}>
          <rect x="1" y="21" width="22" height="22" rx="6" fill="#a78bfa" />
          <text x="12" y="36" fontSize="12" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
            go
          </text>
          <path d="M25 32h10m-4-4 4 4-4 4" stroke="#475569" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="37" y="21" width="26" height="22" rx="6" fill="#f87171" />
          <text x="50" y="36" fontSize="11" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="sans-serif">
            went
          </text>
        </svg>
      );
    case "clause":
      return (
        <svg {...common}>
          <path d="M6 10h30a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H20l-8 8v-8H6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill="#38bdf8" />
          <path d="M28 28h30a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-6v8l-8-8H28a5 5 0 0 1-5-5V33a5 5 0 0 1 5-5z" fill="#fbbf24" />
          <circle cx="15" cy="22" r="2" fill="#fff" />
          <circle cx="22" cy="22" r="2" fill="#fff" />
          <circle cx="29" cy="22" r="2" fill="#fff" />
        </svg>
      );
  }
}
