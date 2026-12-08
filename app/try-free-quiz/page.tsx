import type { Metadata } from "next";
import Link from "next/link";
import QuizPlayer from "../../components/quiz/QuizPlayer";
import { demoQuiz } from "../../lib/demoQuiz";
import { siteConfig } from "../../lib/siteConfig";

const title = "Free English Quiz for Kids (Grade 2 & 3) | Saima Perveen English Academy";
const description =
  "Try a free, fun English quiz with pictures, matching and drag & drop. Practise conjunctions, compound words, prefixes, irregular verbs and clauses. No login needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/try-free-quiz" },
  openGraph: {
    title,
    description,
    url: "/try-free-quiz",
    siteName: siteConfig.siteName,
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function TryFreeQuizPage() {
  return (
    <main style={{ padding: "24px 12px 48px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto 16px", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.8rem", margin: "0 0 6px" }}>Free English Quiz 🎯</h1>
        <p style={{ margin: 0, color: "#475569" }}>
          Pictures, matching and drag &amp; drop. No login needed. Enjoy!
        </p>
      </div>
      <QuizPlayer questions={demoQuiz} />
      <p style={{ textAlign: "center", marginTop: 20 }}>
        <Link href={siteConfig.routes.courses}>Explore all courses →</Link>
      </p>
    </main>
  );
}
