// DEMO CONTENT — game content keyed by session id. Replace freely.

export interface QuizQuestion { q: string; options: string[]; answer: number; explanation: string }
export interface MatchPair { concept: string; definition: string }
export interface TFStatement { statement: string; answer: boolean; explanation: string }

export const quizzes: Record<string, QuizQuestion[]> = {
  launchlab: [
    { q: "Which tool builds the visual shell first?", options: ["Claude Design", "GitHub", "Vercel", "Supabase"], answer: 0, explanation: "Claude Design lets you build the visual shell of your site." },
    { q: "Which export bridges design and code?", options: ["Clone repository", "Handoff to Claude Code…", "Merge pull request", "Log out"], answer: 1, explanation: "Find ‘Handoff to Claude Code…’ in the Share menu’s export options." },
    { q: "Where does a commit save a snapshot?", options: ["On Vercel", "On GitHub only", "Locally on your computer", "In a public preview"], answer: 2, explanation: "Commit saves a snapshot locally; Push sends saved commits to GitHub." },
    { q: "What does a pull request invite?", options: ["Team review before merging", "Automatic deletion", "A password reset", "A new domain"], answer: 0, explanation: "A Pull Request proposes changes and asks teammates to review them before they are added." },
    { q: "What does Vercel do with the repository?", options: ["Only stores history", "Builds and hosts the site", "Only creates tokens", "Replaces GitHub"], answer: 1, explanation: "GitHub stores code; Vercel builds the site and hosts it at a public link." },
  ],
  "session-1": [
    { q: "What does MVP stand for?", options: ["Most Valuable Player", "Minimum Viable Product", "Maximum Value Proposition", "Market Validation Plan"], answer: 1, explanation: "A Minimum Viable Product is the simplest version that lets you learn from real users." },
    { q: "Incremental innovation is…", options: ["A complete industry overhaul", "A small improvement to something existing", "Only about technology", "Always illegal"], answer: 1, explanation: "Incremental innovation improves what exists, step by step." },
    { q: "Product–market fit means…", options: ["The product fits in a box", "A market strongly wants your product", "You have a big marketing budget", "Your competitor copies you"], answer: 1, explanation: "Fit is when a real market pulls the product from you." },
    { q: "Which is a classic disruptive pattern?", options: ["Starting at the low end of a market", "Raising prices every year", "Avoiding customers", "Only selling to luxury buyers"], answer: 0, explanation: "Disruptors often start with simpler, cheaper offers at the low end." },
    { q: "Why prototype early?", options: ["To impress investors only", "To learn cheaply before building big", "Because it's mandatory", "To delay launch"], answer: 1, explanation: "Early prototypes make mistakes cheap." },
  ],
};

export const pairs: Record<string, MatchPair[]> = {
  "yellow-pages-singapore": [
    { concept: "Hub + spokes", definition: "Central governance and data, AI skills in each team" },
    { concept: "Pods", definition: "Organised around goals or segments, not channels" },
    { concept: "Agent boss", definition: "Treat agents like staff: identity, permissions, reviews" },
    { concept: "Human checkpoints", definition: "Redesign workflows with human checkpoints (only 21% have them)" },
    { concept: "Measure with KPIs", definition: "Measure from day one (fewer than 1 in 5 do)" },
  ],
  "session-2": [
    { concept: "Positioning", definition: "The place a brand occupies in the customer's mind" },
    { concept: "Brand equity", definition: "The extra value a brand name adds to a product" },
    { concept: "Tone of voice", definition: "How a brand sounds when it speaks" },
    { concept: "Heritage", definition: "A brand's history used as a source of meaning" },
    { concept: "Scarcity", definition: "Limiting supply to increase desirability" },
  ],
};

export const clockQuestions: Record<string, QuizQuestion[]> = {
  linkedin: [
    { q: "LinkedIn’s mission is to connect…", options: ["Professionals", "Only advertisers"], answer: 0, explanation: "Mission: connect professionals." },
    { q: "How many decision-makers are on LinkedIn?", options: ["5.5M", "130M+"], answer: 1, explanation: "130M+ decision-makers." },
    { q: "92% buy from their…", options: ["Day One list", "Last-click list"], answer: 0, explanation: "92% buy from their ‘Day One’ list." },
    { q: "The B2B rule says sell…", options: ["Capability, not buyability", "Buyability, not capability"], answer: 1, explanation: "Rule 2: sell buyability, not capability." },
    { q: "Most LinkedIn AI citations come from…", options: ["Individuals", "Company pages"], answer: 0, explanation: "75% of LinkedIn citations come from individuals, not company pages." },
    { q: "How often do the notes recommend posting?", options: ["2–3x a week", "Once a year"], answer: 0, explanation: "Post 2–3x a week." },
    { q: "Long articles get how many times more citations?", options: ["2x", "6.5x"], answer: 1, explanation: "Long articles get 6.5x more citations." },
    { q: "Paid amplification buys citations directly?", options: ["Yes", "No"], answer: 1, explanation: "Paid doesn’t buy citations; it boosts the loop." },
  ],
  "session-3": [
    { q: "SWOT: the 'O' stands for…", options: ["Operations", "Opportunities"], answer: 1, explanation: "" },
    { q: "ROI measures…", options: ["Return on investment", "Rate of inflation"], answer: 0, explanation: "" },
    { q: "Porter's model has how many forces?", options: ["Five", "Three"], answer: 0, explanation: "" },
    { q: "KPI means…", options: ["Key Performance Indicator", "Known Price Index"], answer: 0, explanation: "" },
    { q: "B2B sells to…", options: ["Consumers", "Businesses"], answer: 1, explanation: "" },
    { q: "Churn is when customers…", options: ["Leave", "Upgrade"], answer: 0, explanation: "" },
    { q: "CAC stands for…", options: ["Customer Acquisition Cost", "Cash And Credit"], answer: 0, explanation: "" },
    { q: "A 'cash cow' has…", options: ["High share, low growth", "Low share, high growth"], answer: 0, explanation: "" },
    { q: "Gross margin is revenue minus…", options: ["Cost of goods sold", "Taxes only"], answer: 0, explanation: "" },
    { q: "A pivot is…", options: ["A change of strategy", "A type of loan"], answer: 0, explanation: "" },
    { q: "Blue ocean strategy seeks…", options: ["Crowded markets", "Uncontested markets"], answer: 1, explanation: "" },
    { q: "Break-even is when profit equals…", options: ["Zero", "Revenue"], answer: 0, explanation: "" },
  ],
};

export const statements: Record<string, TFStatement[]> = {
  "cape-io": [
    { statement: "Your network is the only asset that follows you from job to job.", answer: true, explanation: "This is one of the session’s career lessons." },
    { statement: "The Cape.io notes recommend growing from 1 to 100 customers in a single step.", answer: false, explanation: "Grow step by step: 1 → 20 → 100 customers." },
    { statement: "Cape.io unifies campaign planning, creation, publishing and measurement.", answer: true, explanation: "One unified platform to plan, create, publish and measure campaigns." },
    { statement: "Feed-powered creative requires prices and inventory to be updated manually in every ad.", answer: false, explanation: "Live data updates ads automatically." },
    { statement: "The session reports a 70% reduction in manual ad-production work.", answer: true, explanation: "-70% manual work in ad production through automation." },
    { statement: "The Cape.io Internship 2027 opportunity asks for a one-slide ASEAN go-to-market vision.", answer: true, explanation: "Send a one-slide ASEAN go-to-market vision." },
  ],
  "session-4": [
    { statement: "Greenwashing means making misleading environmental claims.", answer: true, explanation: "It's marketing that overstates sustainability." },
    { statement: "A subscription model always earns less than one-off sales.", answer: false, explanation: "Recurring revenue often creates more long-term value." },
    { statement: "Circular economy aims to keep materials in use as long as possible.", answer: true, explanation: "Reuse, repair and recycle are at its heart." },
    { statement: "Digital products have zero environmental footprint.", answer: false, explanation: "Servers, devices and data all consume energy." },
    { statement: "A marketplace connects buyers and sellers without owning stock.", answer: true, explanation: "Platforms typically take a commission instead." },
    { statement: "Scope 3 emissions only cover a company's own offices.", answer: false, explanation: "Scope 3 covers the wider value chain." },
  ],
};
