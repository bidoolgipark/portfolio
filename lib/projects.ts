export type Project = {
  slug: string;
  title: string;
  period: string;
  award: string | null;
  tagline: string;
  overview: string;
  sections: { heading: string; body: string }[];
  tech: { label: string; items: string[] }[];
  color: "violet" | "cyan" | "amber" | "pink";
  gradient: string;
  border: string;
  pill: string;
  badge: string;
  githubUrl: string;
  liveUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "pulse-ai",
    title: "Pulse AI — Student Benefits App",
    period: "April 2026",
    award: "2nd Place — AI Foundry Hackathon",
    tagline:
      "Full-stack app that helps NYU students discover discounted venues and get real-time transit directions to reach them.",
    overview:
      "Built in 9 hours at the Pulse AI Foundry Hackathon. NYU students can explore discounted restaurants, museums, cafes, and cultural venues on an interactive campus map, then get real-time subway arrivals and step-by-step multi-modal routing to any benefit location.",
    sections: [
      {
        heading: "Interactive Map & Search",
        body: "The frontend uses react-map-gl to render a live campus map with color-coded markers by category — restaurants, museums, cafes, clothing, and culture. A search screen does real-time fuzzy matching across venue name, description, and address, persisting recent searches in local storage. Clicking any marker opens a detail panel with the venue's discount info and a built-in route planner.",
      },
      {
        heading: "Real-Time Transit Data",
        body: "The transit API parses MTA GTFS-RT protobuf feeds for five NYU-area subway stations: 8 St-NYU (N/Q/R/W), Astor Pl (6), W 4 St A/C/E, W 4 St B/D/F/M, and Houston St (1). Stop IDs are normalized so directional suffixes like N and S both resolve to the correct base stop. Duplicate feed requests are deduplicated so the same MTA endpoint is never hit twice in one request cycle.",
      },
      {
        heading: "Multi-Modal Route Comparison",
        body: "The routes API compares walking and subway options side by side using concurrent async calls. Walking time comes straight from the Mapbox Directions API. The subway option uses haversine distance to find the nearest station, then chains together walk-to-station time, a live train wait pulled from GTFS-RT, an estimated ride duration, and a final walk to the destination. Results are ranked by total minutes and returned with per-segment breakdowns.",
      },
      {
        heading: "Address Autocomplete & Geocoding",
        body: "The geocoding API wraps Mapbox with NYC-specific bias — proximity anchored near Midtown and results bounded to the NYC metro area — so suggestions stay relevant. On the frontend, the address input waits 300ms after the last keystroke before firing a request, keeping API usage minimal while still feeling instant.",
      },
    ],
    tech: [
      { label: "Frontend", items: ["React", "Vite", "react-map-gl", "Mapbox GL JS"] },
      { label: "Backend", items: ["FastAPI", "Python", "asyncio", "httpx"] },
      { label: "APIs", items: ["MTA GTFS-RT", "Mapbox Directions", "Mapbox Geocoding", "NYU PassioGo"] },
      { label: "Data", items: ["Protobuf (gtfs-realtime)", "Haversine distance", "JSON benefits dataset"] },
    ],
    color: "violet",
    gradient: "from-violet-600 to-purple-600",
    border: "border-violet-500/30",
    pill: "bg-violet-500/10 text-violet-300 border border-violet-500/20",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    githubUrl: "https://github.com/bidoolgipark",
  },
  {
    slug: "study-group-matching",
    title: "Study Group Matching Platform",
    period: "Dec 2025 – Present",
    award: null,
    tagline:
      "Full-stack cross-platform app where NYU students find, join, and collaborate in course-based study groups — with a recommendation engine, real-time chat, and admin workflows.",
    overview:
      "A full-stack application built with a Flutter frontend and a FastAPI backend. Students create a profile, enroll in their courses, and get personalized study group recommendations scored by a weighted algorithm. Groups have their own real-time chat rooms, join request workflows, meeting scheduling, and role-based admin controls.",
    sections: [
      {
        heading: "Recommendation Engine",
        body: "Groups are recommended based on how well a student's profile matches the current members of each group. The scoring algorithm weights four factors: work willingness (50%), GPA tier similarity (30%), preferred study location — Kimmel, Bobst, or off-campus (10%), and time preference — before or after noon (10%). The engine calculates per-group averages from existing members, scores each candidate group, and returns a ranked list with a per-factor score breakdown.",
      },
      {
        heading: "Real-Time Group Chat",
        body: "Each study group has a dedicated chat room backed by WebSockets. A connection manager tracks active socket connections per room and broadcasts messages to all connected members. Message history supports cursor-based pagination so earlier conversations load incrementally. Room membership is enforced server-side — only accepted group members can connect or read messages.",
      },
      {
        heading: "Group Workflows & Admin Controls",
        body: "Joining a group goes through a request-and-approval flow: a student submits a join request, and the group admin reviews and accepts or declines it. Accepting a request adds the user to both the group and its chat room in one transaction. Admins can also remove members, which clears them from the group and chat room simultaneously. A background task runs on a schedule to automatically expire past meetings.",
      },
      {
        heading: "Auth & Data Security",
        body: "Authentication uses JWT tokens issued by Supabase Auth. Row Level Security policies on the database ensure users can only read and modify their own profile data. Admin-only operations — like accepting join requests or kicking members — use a separate Supabase admin client that bypasses RLS, keeping elevated permissions isolated from the standard user client.",
      },
    ],
    tech: [
      { label: "Frontend", items: ["Flutter", "Dart"] },
      { label: "Backend", items: ["FastAPI", "Python", "WebSockets"] },
      { label: "Database", items: ["Supabase", "PostgreSQL", "RLS"] },
      { label: "Features", items: ["JWT Auth", "Recommendation Engine", "Real-Time Chat", "Background Tasks"] },
    ],
    color: "cyan",
    gradient: "from-cyan-600 to-teal-600",
    border: "border-cyan-500/30",
    pill: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    githubUrl: "https://github.com/jude-mok/Study_Group_Matcher",
  },
  {
    slug: "netflix-ratings",
    title: "Netflix Movie Ratings Analysis",
    period: "Nov 2025 – Dec 2025",
    award: null,
    tagline:
      "Capstone ML project revisiting the Netflix Prize — predicting ratings across 5,000 movies and 27 million training samples using a regularized bias model.",
    overview:
      "A capstone project for Introduction to Machine Learning at NYU, based on a subset of the real Netflix Prize dataset. The dataset contains over 27 million ratings from ~472,000 users across 5,000 movies. The goal was to build a regression model that predicts a held-out rating per movie as accurately as possible, measured by RMSE. The final model achieved an RMSE of 0.9902.",
    sections: [
      {
        heading: "Model Architecture",
        body: "Each predicted rating is broken down into three components: a global mean computed from all training ratings, a user bias that captures how much a reviewer tends to rate above or below that mean, and a movie bias that captures whether a film is generally rated higher or lower than average. Both bias terms are regularized with a lambda of 10, which shrinks estimates toward zero for users and movies with very few ratings — preventing overfitting on sparse data.",
      },
      {
        heading: "Train / Test Split",
        body: "One rating per movie was randomly held out as the test set, giving 5,000 test samples against 27 million training ratings. A fixed random seed was used to make the split reproducible and unique per student. This approach ensures every movie is represented in the test set without leaking any test-movie ratings into the training of the bias terms.",
      },
      {
        heading: "Results & Analysis",
        body: "The residual distribution came out approximately normal with a mean of 0.127 and a standard deviation of 0.982, showing no strong systematic bias in predictions. The actual vs. predicted scatter plot displayed five vertical bands — a natural result of ratings being whole numbers from 1 to 5 — with a positive correlation of 0.59 and an R-squared of 0.35. One notable finding: movie bias variance (0.250) was roughly twice the user bias variance (0.105), suggesting that disagreement about a film's quality varies more than individual reviewer tendencies.",
      },
    ],
    tech: [
      { label: "Language", items: ["Python"] },
      { label: "Libraries", items: ["NumPy", "Matplotlib"] },
      { label: "ML Concepts", items: ["Regularized Regression", "Bias Decomposition", "RMSE", "Train/Test Split", "Residual Analysis"] },
    ],
    color: "amber",
    gradient: "from-amber-600 to-orange-600",
    border: "border-amber-500/30",
    pill: "bg-amber-500/10 text-amber-300 border border-amber-500/20",
    badge: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    githubUrl: "https://github.com/bidoolgipark",
  },
  {
    slug: "global-ai-film-festival",
    title: "2025 Global AI Film Festival",
    period: "May 2025 – Jul 2025",
    award: null,
    tagline:
      "Data management and AI analysis role for an international film festival showcasing AI-generated and AI-assisted short films.",
    overview:
      "Worked with Korea Metaverse Journal to organize and analyze submissions for the 2025 Global AI Film Festival. Responsibilities spanned database management, participant coordination, and technical analysis of AI techniques used in submitted films to assist the judging panel.",
    sections: [
      {
        heading: "Database Management",
        body: "Built and maintained a structured Excel database tracking 300+ film submissions and their associated participant records. The database captured film metadata, submission status, contact information, and judging scores. Keeping this clean and queryable was critical for coordinating across the editorial and logistics teams.",
      },
      {
        heading: "AI Technique Analysis",
        body: "Reviewed submitted short films and identified the AI methods used in each — including generative video models, deepfake compositing, AI-assisted animation, and text-to-image pipelines. This analysis was documented and handed to judges to provide technical context when evaluating creative and technical merit.",
      },
      {
        heading: "Field Reporting at COEX",
        body: "Alongside the festival work, supported Korea Metaverse Journal's editorial team with field reporting at the COEX Exhibition Hall, covering 100+ companies in the AI and technology space. Collected exhibitor information and organized it into the journal's internal database for news coverage.",
      },
    ],
    tech: [
      { label: "Tools", items: ["Microsoft Excel", "Structured Databases"] },
      { label: "Domain", items: ["AI Film Analysis", "Generative AI", "Data Organization", "Field Reporting"] },
    ],
    color: "pink",
    gradient: "from-pink-600 to-rose-600",
    border: "border-pink-500/30",
    pill: "bg-pink-500/10 text-pink-300 border border-pink-500/20",
    badge: "bg-pink-500/10 text-pink-300 border-pink-500/20",
    githubUrl: "https://github.com/bidoolgipark",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
