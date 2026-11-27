// Mock blog posts — replace with real content before indexing the blog.
export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string; // ISO
  author: string;
  image: string;
  excerpt: string;
  content: string[];
};

export const blogs: BlogPost[] = [
  {
    slug: "candlestick-patterns-for-beginners",
    title: "Candlestick Patterns Every Beginner Should Know",
    category: "Technical Analysis",
    date: "2026-11-20",
    author: "Delta Mentor Team",
    image: "/assets/img/blog/800/blog-1-800.jpg",
    excerpt:
      "Doji, hammer, engulfing — learn to read the stories price tells on every chart.",
    content: [
      "Candlesticks are the language of the market. Each candle shows the open, high, low and close for a period, and together they reveal the balance between buyers and sellers.",
      "Start with three patterns: the doji (indecision), the hammer (possible reversal after a downtrend) and the engulfing pattern (strong shift in momentum).",
      "Never trade a pattern in isolation. Confirm it with trend direction, support and resistance, and volume before committing capital.",
    ],
  },
  {
    slug: "risk-management-2-percent-rule",
    title: "Risk Management: The 2% Rule Explained",
    category: "Risk Management",
    date: "2026-11-12",
    author: "Delta Mentor Team",
    image: "/assets/img/blog/800/blog-2-800.jpg",
    excerpt:
      "Why professional traders never risk more than a small slice of their capital on a single trade.",
    content: [
      "The 2% rule says you should never risk more than 2% of your trading capital on a single trade. With ₹1,00,000, that is a maximum loss of ₹2,000 per trade.",
      "This keeps a losing streak survivable. Ten consecutive losses still leave you with over 80% of your capital.",
      "Combine the rule with a pre-defined stop loss so position size is calculated before you enter, not after.",
    ],
  },
  {
    slug: "forex-vs-stock-market",
    title: "Forex vs Stock Market: Which Should You Learn First?",
    category: "Markets",
    date: "2026-11-02",
    author: "Delta Mentor Team",
    image: "/assets/img/blog/800/blog-3-800.jpg",
    excerpt:
      "Trading hours, leverage, liquidity — a side-by-side look at two of the most popular markets.",
    content: [
      "Forex trades 24 hours a day, five days a week, with high liquidity and leverage. Stocks trade in set sessions and are tied to company fundamentals.",
      "Beginners who prefer structure often start with equities; those with flexible schedules may find forex more accessible.",
      "Whichever you choose, the core skills — chart reading, risk control and discipline — transfer between markets.",
    ],
  },
  {
    slug: "trading-psychology-discipline",
    title: "Trading Psychology: Building Discipline That Lasts",
    category: "Psychology",
    date: "2026-10-24",
    author: "Delta Mentor Team",
    image: "/assets/img/blog/800/blog-4-800.jpg",
    excerpt:
      "Fear and greed move markets — and traders. Here's how to keep emotions out of your decisions.",
    content: [
      "Most trading mistakes are emotional: revenge trading after a loss, or doubling down out of overconfidence.",
      "A written trading plan with entry, exit and risk rules removes in-the-moment guesswork.",
      "Keep a trading journal. Reviewing your own decisions weekly is one of the fastest ways to improve.",
    ],
  },
  {
    slug: "support-and-resistance-basics",
    title: "Support and Resistance: Drawing Levels That Matter",
    category: "Technical Analysis",
    date: "2026-10-15",
    author: "Delta Mentor Team",
    image: "/assets/img/blog/800/blog-5-800.jpg",
    excerpt:
      "Find the price zones where buyers and sellers repeatedly step in — and use them to plan trades.",
    content: [
      "Support is a zone where falling prices tend to stop; resistance is where rising prices stall.",
      "Use higher timeframes to mark major levels, then refine entries on lower timeframes.",
      "Treat levels as zones, not exact lines — markets rarely respect a single price to the paisa.",
    ],
  },
  {
    slug: "how-to-start-a-brokerage",
    title: "How to Start Your Own Brokerage: A Roadmap",
    category: "Business",
    date: "2026-10-05",
    author: "Delta Mentor Team",
    image: "/assets/img/blog/800/blog-1-800.jpg",
    excerpt:
      "From licensing to liquidity providers — the key steps to launching a brokerage business.",
    content: [
      "Launching a brokerage starts with choosing a jurisdiction and understanding its licensing requirements.",
      "Next come technology decisions: trading platform, CRM, payment gateways and liquidity providers.",
      "Finally, build trust through transparent pricing, strong compliance and responsive client support.",
    ],
  },
];

export const getBlog = (slug: string) => blogs.find((b) => b.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
