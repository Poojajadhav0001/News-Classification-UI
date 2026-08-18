export const AI_CLASSIFICATION_PROMPT = `Classify the news into:
- Category: Automotive / Non-Automotive / Not Relevant
- Type: OE / Aftermarket
- FocusArea: EV / Technology / Finance / Supply Chain / Manufacturing / Mobility
- Region: Global / USA / Europe / Asia

Return output in JSON format only.`;

const automotiveKeywords = [
  "tesla",
  "ev",
  "battery",
  "vehicle",
  "automaker",
  "automotive",
  "charging",
  "dealership",
  "fleet",
  "mobility",
  "tire",
  "car",
  "truck",
  "hybrid",
  "autonomous",
];

const aftermarketKeywords = [
  "repair",
  "parts",
  "accessories",
  "service",
  "retrofit",
  "dealership",
  "maintenance",
  "tire",
];

const focusAreaRules = [
  { label: "EV", keywords: ["ev", "battery", "charging", "electric"] },
  { label: "Finance", keywords: ["stock", "market", "funding", "revenue", "investment"] },
  { label: "Technology", keywords: ["ai", "chip", "software", "robot", "cloud"] },
  { label: "Supply Chain", keywords: ["supply", "logistics", "port", "shipment"] },
  { label: "Manufacturing", keywords: ["factory", "plant", "production", "manufacturing"] },
  { label: "Mobility", keywords: ["fleet", "transport", "mobility", "rideshare"] },
];

const regionRules = [
  { label: "USA", keywords: ["us ", "usa", "california", "detroit", "texas", "new york"] },
  { label: "Europe", keywords: ["europe", "germany", "france", "uk", "sweden"] },
  { label: "Asia", keywords: ["india", "china", "japan", "singapore", "korea"] },
];

export function classifyArticle(article) {
  const text = `${article.title} ${article.description}`.toLowerCase();

  const category = automotiveKeywords.some((keyword) => text.includes(keyword))
    ? "Automotive"
    : "Non-Automotive";

  const type =
    category === "Automotive" &&
    aftermarketKeywords.some((keyword) => text.includes(keyword))
      ? "Aftermarket"
      : "OE";

  const focusArea =
    focusAreaRules.find((rule) =>
      rule.keywords.some((keyword) => text.includes(keyword))
    )?.label ?? "Technology";

  const region =
    regionRules.find((rule) =>
      rule.keywords.some((keyword) => text.includes(keyword))
    )?.label ?? "Global";

  return {
    Category: category,
    Type: type,
    FocusArea: focusArea,
    Region: region,
  };
}

const imageSet = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
];

const rawNewsData = [
  {
    title: "Tesla launches new EV battery platform",
    description: "The updated pack promises a 20% range lift for upcoming vehicle models.",
    url: "https://example.com/news1",
  },
  {
    title: "Global stock markets close higher after cooling inflation data",
    description: "Investors responded positively as financial markets posted broad gains.",
    url: "https://example.com/news2",
  },
  {
    title: "Ford opens a new battery assembly plant in Michigan",
    description: "The facility expands EV manufacturing capacity in the USA.",
    url: "https://example.com/news3",
  },
  {
    title: "Nvidia unveils a new AI chip for enterprise cloud workloads",
    description: "The processor targets faster model training and lower energy use.",
    url: "https://example.com/news4",
  },
  {
    title: "BMW expands fast-charging network across Europe",
    description: "Drivers will gain access to more public charging stations in Germany and France.",
    url: "https://example.com/news5",
  },
  {
    title: "Auto parts retailers report stronger aftermarket demand",
    description: "Repair and maintenance categories helped quarterly revenue grow.",
    url: "https://example.com/news6",
  },
  {
    title: "Indian startup raises funding for autonomous delivery robots",
    description: "The fresh investment will support production and city pilot programs.",
    url: "https://example.com/news7",
  },
  {
    title: "Toyota pilots hybrid fleet software for urban logistics",
    description: "The mobility platform is designed to improve route efficiency in Asia.",
    url: "https://example.com/news8",
  },
  {
    title: "Apple shares rise after services revenue beats forecasts",
    description: "Wall Street analysts cited improving margins and stronger subscriptions.",
    url: "https://example.com/news9",
  },
  {
    title: "Mercedes debuts a new electric van for commercial fleets",
    description: "The launch focuses on European transport operators and delivery companies.",
    url: "https://example.com/news10",
  },
  {
    title: "Semiconductor shortage eases as supply chain conditions improve",
    description: "Manufacturers reported shorter lead times and more stable shipments globally.",
    url: "https://example.com/news11",
  },
  {
    title: "Hyundai adds over-the-air software upgrades to new EV lineup",
    description: "The feature improves remote diagnostics and connected vehicle performance.",
    url: "https://example.com/news12",
  },
  {
    title: "US banks invest in cybersecurity after major fraud alerts",
    description: "Executives are increasing technology budgets and monitoring tools.",
    url: "https://example.com/news13",
  },
  {
    title: "Rivian expands service centers and accessory catalog",
    description: "The company is strengthening its aftermarket support for truck owners.",
    url: "https://example.com/news14",
  },
  {
    title: "Volkswagen signs lithium supply agreement with an Australian miner",
    description: "The deal aims to protect battery material access for future EV production.",
    url: "https://example.com/news15",
  },
  {
    title: "Singapore logistics firms adopt AI planning tools",
    description: "New software reduces freight delays and improves regional shipment forecasts.",
    url: "https://example.com/news16",
  },
  {
    title: "GM tests bidirectional charging for home energy backup",
    description: "The program links electric vehicles with residential power resilience.",
    url: "https://example.com/news17",
  },
  {
    title: "Retail sales climb as consumer confidence recovers",
    description: "Analysts expect non-automotive spending to remain resilient through the quarter.",
    url: "https://example.com/news18",
  },
  {
    title: "Bosch introduces connected diagnostics tools for repair shops",
    description: "The aftermarket platform helps technicians detect faults faster.",
    url: "https://example.com/news19",
  },
  {
    title: "Lucid reports improved factory output in Arizona",
    description: "Production efficiency gains support the next phase of premium EV manufacturing.",
    url: "https://example.com/news20",
  },
  {
    title: "Amazon grows robotics footprint in warehouse operations",
    description: "The company says automation is lowering handling time and improving safety.",
    url: "https://example.com/news21",
  },
  {
    title: "Volvo launches safety-focused software suite for connected cars",
    description: "The update blends ADAS features, cloud services, and predictive maintenance.",
    url: "https://example.com/news22",
  },
  {
    title: "Oil prices edge lower as global demand forecasts soften",
    description: "Energy traders are reassessing growth expectations across major regions.",
    url: "https://example.com/news23",
  },
  {
    title: "Mahindra unveils compact electric SUV for India",
    description: "The new vehicle targets urban buyers with extended battery range and fast charging.",
    url: "https://example.com/news24",
  },
];

const newsData = rawNewsData.map((article, index) => ({
  ...article,
  image: imageSet[index % imageSet.length],
}));

export default newsData;
