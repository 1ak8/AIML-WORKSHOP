// Content for the AI/ML learning library.
// Everything here comes from the AIML Website Content & Recommendation Report.

export const site = {
  name: "AI/ML Basics",
  kicker: "Learning library",
  promise: "AI and machine learning, explained for people starting from zero.",
  authors: [
    { name: "Aditya Suryawanshi", role: "Author" },
    { name: "Mona Karale", role: "Co-author" },
  ],
  date: "08 December 2026",
  email: "hello@yourcollege.edu",
};

export const navLinks = [
  { label: "Start here", href: "#foundations" },
  { label: "Lessons", href: "#lessons" },
  { label: "Recommender", href: "#recommender" },
  { label: "Compare", href: "#compare" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export const stats = [
  { value: "10", label: "starter lessons" },
  { value: "4", label: "recommender types" },
  { value: "6", label: "learner problems" },
  { value: "30", label: "day path" },
];

export const foundations = [
  {
    key: "AI",
    name: "Artificial intelligence",
    role: "The goal",
    body: "Machines that behave intelligently: recognising a photo, answering a question, choosing a route.",
  },
  {
    key: "ML",
    name: "Machine learning",
    role: "The method",
    body: "The computer learns patterns from examples instead of following hand-written rules.",
  },
  {
    key: "DL",
    name: "Deep learning",
    role: "The power family",
    body: "Machine learning built from neural networks, behind translation, vision and chatbots.",
  },
];

export const foundationsNotes = [
  "Every deep-learning system is machine learning.",
  "Every machine-learning system is artificial intelligence.",
  "The reverse is not true: not all AI learns from data.",
];

export const audience = [
  "Students starting from zero",
  "Non-CS branches",
  "Teachers and clubs",
  "Curious beginners",
];

export const learningTypes = [
  {
    name: "Supervised",
    example: "Learn from labelled examples",
    use: "Spam filters, exam-score prediction",
    accent: "coral",
  },
  {
    name: "Unsupervised",
    example: "Find groups without labels",
    use: "Customer segments, topic discovery",
    accent: "cobalt",
  },
  {
    name: "Reinforcement",
    example: "Learn by reward and error",
    use: "Game agents, robot walking",
    accent: "ink",
  },
];

export const pipeline = [
  { step: "Collect", note: "Gather examples" },
  { step: "Train", note: "Find the pattern" },
  { step: "Test", note: "Check on new data" },
  { step: "Predict", note: "Use it for real" },
];

const lesson = (item) => ({ format: "Read", ...item });

export const topics = [
  { id: "all", label: "All lessons" },
  { id: "ai-basics", label: "AI basics" },
  { id: "ml", label: "Machine learning" },
  { id: "algorithms", label: "Algorithms" },
  { id: "deep-learning", label: "Deep learning" },
  { id: "ethics", label: "Ethics" },
  { id: "next-steps", label: "Next steps" },
];

export const lessons = [
  lesson({
    id: "what-is-ai",
    title: "What is AI, really?",
    summary:
      "A plain definition, three real examples, and why AI is not a robot. Start here if the word feels vague.",
    topic: "ai-basics",
    topics: ["ai-basics", "ml"],
    level: "Beginner",
    minutes: 6,
    views: 1840,
    collab: 0.62,
    featured: true,
    next: "ai-vs-ml",
  }),
  lesson({
    id: "ai-vs-ml",
    title: "AI vs ML vs deep learning",
    summary:
      "Three terms people use interchangeably. One nested picture keeps them separate in your head for good.",
    topic: "ai-basics",
    topics: ["ai-basics", "ml", "deep-learning"],
    level: "Beginner",
    minutes: 7,
    views: 1610,
    collab: 0.71,
    next: "how-models-learn",
  }),
  lesson({
    id: "how-models-learn",
    title: "How a model learns",
    summary:
      "Data in, patterns out. Follow one example from collection to training to a single prediction — no equations.",
    topic: "ml",
    topics: ["ml", "algorithms"],
    level: "Beginner",
    minutes: 9,
    views: 1480,
    collab: 0.79,
    next: "regression",
  }),
  lesson({
    id: "regression",
    title: "Regression, without the maths",
    summary:
      "Predicting a number, like a price or a score. One line, one error, and a loop that keeps improving it.",
    topic: "algorithms",
    topics: ["ml", "algorithms"],
    level: "Beginner",
    minutes: 10,
    views: 970,
    collab: 0.68,
    next: "trees-and-knn",
  }),
  lesson({
    id: "trees-and-knn",
    title: "Decision trees and k-NN",
    summary:
      "Two classifiers you can draw on paper. How a tree asks questions, and how k-NN votes with its neighbours.",
    topic: "algorithms",
    topics: ["algorithms", "ml"],
    level: "Beginner",
    minutes: 8,
    views: 1220,
    collab: 0.74,
    next: "clustering",
  }),
  lesson({
    id: "clustering",
    title: "Clustering: finding groups",
    summary:
      "No labels, no answer key. How a model groups similar things, and how to tell whether the groups mean anything.",
    topic: "algorithms",
    topics: ["algorithms", "ml"],
    level: "Intermediate",
    minutes: 9,
    views: 760,
    collab: 0.58,
    next: "neural-networks",
  }),
  lesson({
    id: "neural-networks",
    title: "Neural networks to transformers",
    summary:
      "From one neuron to the attention trick behind modern chatbots. The shape of deep learning, in pictures.",
    topic: "deep-learning",
    topics: ["deep-learning", "ml"],
    level: "Intermediate",
    minutes: 12,
    views: 2130,
    collab: 0.83,
    next: "chatbots",
  }),
  lesson({
    id: "chatbots",
    title: "What chatbots can and cannot do",
    summary:
      "Why a language model sounds confident, where it fails, and how to check an answer before you trust it.",
    topic: "deep-learning",
    topics: ["deep-learning", "ethics"],
    level: "Beginner",
    minutes: 7,
    views: 1980,
    collab: 0.88,
    next: "ethics",
  }),
  lesson({
    id: "ethics",
    title: "Accuracy, bias and privacy",
    summary:
      "A model can be accurate and still unfair. The three questions to ask before any AI system is used on people.",
    topic: "ethics",
    topics: ["ethics", "ml"],
    level: "Beginner",
    minutes: 8,
    views: 890,
    collab: 0.66,
    next: "next-30-days",
  }),
  lesson({
    id: "next-30-days",
    title: "Your next 30 days",
    summary:
      "A realistic first-project plan, the free resources to follow it, and what to build in week one.",
    topic: "next-steps",
    topics: ["next-steps", "ai-basics"],
    level: "Beginner",
    minutes: 5,
    views: 1340,
    collab: 0.81,
    next: "what-is-ai",
  }),
];

export const whySite = [
  {
    title: "Learning continues after class",
    body: "A workshop ends in three hours. A library keeps the notes, examples and next steps in one place.",
  },
  {
    title: "One clear path, not a link dump",
    body: "Every lesson names its prerequisite and its follow-up, so you never wonder what to open next.",
  },
  {
    title: "Recommendations you can inspect",
    body: "Each suggestion says why it appeared. Content match, learner behaviour, or crowd choice.",
  },
];

export const problems = [
  {
    title: "One size fits all",
    body: "A total beginner and a returning learner need different things, but see the same page in the same order.",
  },
  {
    title: "Content overload",
    body: "Lessons, links and resources compete for attention, so good material gets buried.",
  },
  {
    title: "No clear next step",
    body: "The page ends without a follow-up, so learners stop after one lesson.",
  },
  {
    title: "Scattered resources",
    body: "Links live in chats, PDFs and random folders, and cannot be found again.",
  },
  {
    title: "The cold start",
    body: "A new visitor has no history, so personalisation has nothing to work with on day one.",
  },
  {
    title: "No feedback loop",
    body: "Clicks and completions are not recorded, so the site cannot learn what actually helps.",
  },
];

export const approaches = [
  {
    id: "popular",
    name: "Popular",
    question: "What works for most people?",
    body: "Ranks lessons by views, saves and completion. It is the safe default for a first-time visitor.",
    signals: "Views, saves, completion rate, recency",
    good: "Simple, fast, works on day one",
    limit: "The same list for everyone; popular keeps winning",
    coldStart: "Strong",
    explain: "High",
    weakness: "Same list for everyone; popularity bias",
  },
  {
    id: "content",
    name: "Content-based",
    question: "What is similar to this?",
    body: "Matches the tags, level and format of what you already picked to other lessons that share them.",
    signals: "Topic tags, level, format, keywords",
    good: "Personal from the first click; explainable",
    limit: "Recommends more of the same; weak discovery",
    coldStart: "Good",
    explain: "High",
    weakness: "Filter bubble; needs honest tags",
  },
  {
    id: "collaborative",
    name: "Collaborative",
    question: "What did learners like you finish?",
    body: "Finds patterns in the user–item matrix. If two people read the same lessons, each gets what the other finished.",
    signals: "Views, completions, saves, ratings",
    good: "Finds unexpected lessons; improves with data",
    limit: "Needs data; new users and lessons suffer",
    coldStart: "Weak",
    explain: "Medium",
    weakness: "Sparse data; cold start for new users and lessons",
  },
  {
    id: "hybrid",
    name: "Hybrid",
    question: "What fits all three signals?",
    body: "Blends content, collaborative and popular scores into one ranked feed with weights you control.",
    signals: "All of the above, weighted",
    good: "Handles cold start; adds diversity; stable",
    limit: "More moving parts to tune and maintain",
    coldStart: "Strong",
    explain: "Medium",
    weakness: "Tuning and maintenance are harder",
  },
];

export const similarity = [
  { name: "Cosine", body: "Angle between two vectors. Standard for text and tags." },
  { name: "Euclidean", body: "Straight-line distance. Useful for numeric features." },
  { name: "Jaccard", body: "Overlap of two sets. Good for tags and skills." },
  { name: "Pearson", body: "Correlation of ratings. Common in collaborative filtering." },
];

export const sharedTraits = [
  "All produce a ranked list of lessons.",
  "All need clean, honest content metadata.",
  "All improve when feedback is logged.",
  "All can be measured with ranking metrics.",
];

export const differences = [
  { name: "Popular", body: "Ignores the person." },
  { name: "Content", body: "Ignores other people." },
  { name: "Collaborative", body: "Ignores what an item means." },
  { name: "Hybrid", body: "Balances all three." },
];

export const roadmap = [
  {
    week: "Week 1",
    title: "Get the vocabulary",
    body: "AI vs ML vs DL, how a model learns, and one live demo. Read four short lessons.",
    lessons: 4,
  },
  {
    week: "Week 2",
    title: "Try an algorithm by hand",
    body: "Regression, decision trees and k-NN on a small dataset. Draw the boundary yourself first.",
    lessons: 3,
  },
  {
    week: "Week 3",
    title: "Go a level deeper",
    body: "Neural networks, transformers and what a chatbot actually does with your prompt.",
    lessons: 2,
  },
  {
    week: "Week 4",
    title: "Build and check it",
    body: "Ship one small project, then test it for bias, privacy and the cases where it fails.",
    lessons: 1,
  },
];

export const phases = [
  { n: "1", name: "Content first", note: "Lessons written, tagged and published." },
  { n: "2", name: "Baselines", note: "Popular feed plus related lessons." },
  { n: "3", name: "Behaviour", note: "Events, interest profiles, collaborative signals." },
  { n: "4", name: "Hybrid and tune", note: "Weighted ranker, tests, monthly review." },
];

export const buildStack = [
  { label: "Frontend", value: "React + Vite" },
  { label: "Backend", value: "Node/Express or FastAPI" },
  { label: "Database", value: "PostgreSQL or Supabase" },
  { label: "ML layer", value: "Python + scikit-learn" },
  { label: "Cache", value: "Redis for ranked lists" },
  { label: "Hosting", value: "Vercel + Render" },
];

export const outcomes = [
  {
    title: "Find",
    body: "A learner finds a relevant lesson in under a minute.",
  },
  {
    title: "Finish",
    body: "They complete a short path instead of bouncing between pages.",
  },
  {
    title: "Return",
    body: "They come back because the next step was obvious and useful.",
  },
];

export const weights = { content: 45, collaborative: 35, popular: 20 };

export const topicLabels = Object.fromEntries(topics.map((t) => [t.id, t.label]));

export const faqs = [
  {
    q: "Do I need to know Python or maths?",
    a: "No. Every lesson starts from zero and uses diagrams, examples and a browser demo. You will not write code from scratch, and no formulas are required to follow the ideas.",
  },
  {
    q: "I'm not from a computer science branch. Is this for me?",
    a: "Yes, especially if you are not. AI is showing up in every field, and the material assumes no technical background beyond using a smartphone.",
  },
  {
    q: "How does the recommender choose what to show me?",
    a: "It blends three signals: what matches your interests, what learners like you finished, and what is read most this week. Each suggestion shows which signal won, and you can change the weights yourself in the lab.",
  },
  {
    q: "What is the best order for the lessons?",
    a: "Start with What is AI, then AI vs ML vs DL, then How a model learns. After that, follow the next-step link at the end of each lesson, or use the 30-day roadmap above.",
  },
  {
    q: "Are the resources free?",
    a: "Yes. Everything linked from a lesson is free and beginner-safe: open courses, public datasets, cheat-sheets and starter notebooks.",
  },
  {
    q: "Where does the content come from?",
    a: "From the AIML Website Content and Recommendation Report by Aditya Suryawanshi and Mona Karale, published 08 December 2026. The lessons are written from that plan.",
  },
];
