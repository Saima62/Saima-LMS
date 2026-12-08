// ============================================================
// Saima Academy - growth add-on settings
// EDIT ONLY THIS FILE to change links, badges, reviews and texts.
// Nothing here touches Supabase or Auth.
// ============================================================

export type Review = {
  name: string; // e.g. "Parent of Grade 3 student"
  text: string; // the real review text (get the person's permission first)
  stars?: number; // 1 to 5
  source?: string; // e.g. "Fiverr", "Upwork", "WhatsApp"
};

export const siteConfig = {
  siteName: "Saima Perveen English Academy",
  // Set NEXT_PUBLIC_SITE_URL in Vercel when you buy your own domain.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://saima-lms-8pqx.vercel.app",

  // Change these only if your page addresses are different.
  routes: {
    register: "/register",
    login: "/login",
    courses: "/courses",
    about: "/about",
    freeQuiz: "/try-free-quiz",
  },

  teacher: {
    name: "Saima Perveen",
    title: "English Teacher & Online Tutor",
    bio:
      "I help kids and adults speak and write English with confidence through friendly, step-by-step lessons, practice quizzes and live classes.",
    // Optional: paste a photo URL (https://...). Leave empty to show a friendly initial.
    photoUrl: "",

    // IMPORTANT: use PUBLIC profile links (visitors must open them without logging in).
    upwork: "https://www.upwork.com/freelancers/~018f8da61316b00792",
    // The link you sent was a seller_dashboard link (private, only you can open it).
    // This is the public Fiverr profile address built from your username. Open it in an
    // incognito window to confirm it shows your profile, then keep it.
    fiverr: "https://www.fiverr.com/saima62sp",

    // Badges. Keep only the ones that are true for you.
    badges: [
      { label: "Active on Upwork", icon: "✅" },
      { label: "Active on Fiverr", icon: "✅" },
      { label: "Verified Teacher", icon: "🎓" },
    ],
  },

  // Real student/parent reviews only. While this list is empty, the reviews
  // section stays hidden on the homepage (no fake reviews).
  // Example to copy:
  // { name: "Parent of Grade 3 student", text: "My daughter loves the picture quizzes!", stars: 5, source: "WhatsApp" },
  reviews: [] as Review[],

  whyJoin: [
    { icon: "🎥", title: "Live classes", text: "Join Zoom / Google Meet classes and ask questions in real time." },
    { icon: "🧩", title: "Fun picture quizzes", text: "Colourful practice with pictures, matching and drag & drop." },
    { icon: "📈", title: "Track progress", text: "See finished lessons, quiz scores and learning streaks." },
    { icon: "🏅", title: "Certificates", text: "Earn a certificate when you complete a course." },
    { icon: "👩‍🏫", title: "Personal attention", text: "Friendly teacher feedback on assignments and speaking." },
    { icon: "👨‍👩‍👧", title: "For kids and adults", text: "Courses from beginner English to workplace communication." },
  ],
};
