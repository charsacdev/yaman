/*
  Shared data layer for Can Yaman Foundation.
  Uses localStorage so admin edits (target/raised) reflect on the public page.
  This is a design/demo data layer — no server involved.
*/

const STORAGE_KEY = "canyaman_projects_v2";
const AUTH_KEY = "canyaman_admin_session";

const PILLARS = {
  children: { label: "Children's Welfare", icon: "child", color: "sunrise" },
  disaster: { label: "Disaster Relief", icon: "shield", color: "ocean" },
  community: { label: "Community Development", icon: "hands", color: "leaf" },
};

const SEED_PROJECTS = [
  {
    id: "p1",
    title: "Bright Beginnings School Fund",
    pillar: "children",
    description:
      "Books, uniforms, and safe classrooms for 500 children who'd otherwise miss out on school this year.",
    image: "assets/images/projects/children-welfare.jpg",
    target: 5000000,
    raised: 3500000,
    featured: true,
  },
  {
    id: "p2",
    title: "Flood Relief: Riverside Districts",
    pillar: "disaster",
    description:
      "Emergency shelter, clean water, and medical care for families displaced by this month's flooding.",
    image: "assets/images/projects/disaster-relief.jpg",
    target: 6000000,
    raised: 5200000,
    featured: true,
  },
  {
    id: "p3",
    title: "Clean Water Wells Initiative",
    pillar: "community",
    description:
      "Building 10 solar-powered wells so communities no longer have to walk miles for clean water.",
    image: "assets/images/projects/clean-water.jpg",
    target: 4000000,
    raised: 2300000,
    featured: true,
  },
  {
    id: "p4",
    title: "After-School Safe Spaces",
    pillar: "children",
    description:
      "Supervised, nourishing after-school programs so kids have somewhere safe to go while parents work.",
    image: "assets/images/projects/after-school.jpg",
    target: 2000000,
    raised: 1200000,
    featured: false,
  },
  {
    id: "p5",
    title: "Rapid Response Emergency Kits",
    pillar: "disaster",
    description:
      "Pre-packed emergency kits ready to deploy within 24 hours of the next disaster.",
    image: "assets/images/projects/emergency-kits.jpg",
    target: 2500000,
    raised: 1800000,
    featured: false,
  },
  {
    id: "p6",
    title: "Job Training for Young Adults",
    pillar: "community",
    description:
      "Vocational training and job placement support for young adults rebuilding their futures.",
    image: "assets/images/projects/job-training.jpg",
    target: 2000000,
    raised: 1000000,
    featured: false,
  },
];

function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PROJECTS));
      return structuredClone(SEED_PROJECTS);
    }
    return JSON.parse(raw);
  } catch (e) {
    return structuredClone(SEED_PROJECTS);
  }
}

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function resetProjects() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PROJECTS));
  return structuredClone(SEED_PROJECTS);
}

function formatCurrency(n) {
  return "$" + Number(n || 0).toLocaleString("en-US");
}

function percentFunded(raised, target) {
  if (!target || target <= 0) return 0;
  return Math.min(100, Math.round((raised / target) * 100));
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/* ---------------- News ---------------- */

const NEWS_KEY = "canyaman_news_v1";

const SEED_NEWS = [
  {
    id: "n1",
    date: "2026-06-18",
    title: "Can Yaman visits flood relief camps in Riverside",
    caption: "A firsthand look at the emergency response effort now in its third week, with over 400 families sheltered.",
    image: "assets/images/news/news-1.jpg",
  },
  {
    id: "n2",
    date: "2026-05-29",
    title: "Bright Beginnings breaks ground on 3 new classrooms",
    caption: "Construction begins on new safe learning spaces for 500 children in the coming school year.",
    image: "assets/images/news/news-2.jpg",
  },
  {
    id: "n3",
    date: "2026-04-03",
    title: "Annual Report 2025 is here",
    caption: "A transparent look at every dollar raised last year and exactly where it went.",
    image: "assets/images/news/news-3.jpg",
  },
  {
    id: "n4",
    date: "2026-03-14",
    title: "Can Yaman Foundation named official charity partner at Milan Fashion Week gala",
    caption: "Proceeds from the evening's auction go directly to the Clean Water Wells Initiative.",
    image: "assets/images/news/news-4.jpg",
  },
  {
    id: "n5",
    date: "2026-02-02",
    title: "Job training program graduates its first 40 participants",
    caption: "Young adults from the community development program complete vocational certification.",
    image: "assets/images/news/news-5.jpg",
  },
  {
    id: "n6",
    date: "2026-01-10",
    title: "Can Yaman named UNICEF-partner NGO ambassador for 2026",
    caption: "A renewed commitment to expanding the foundation's reach into new regions this year.",
    image: "assets/images/news/news-6.jpg",
  },
];

function loadNews() {
  try {
    const raw = localStorage.getItem(NEWS_KEY);
    if (!raw) {
      localStorage.setItem(NEWS_KEY, JSON.stringify(SEED_NEWS));
      return structuredClone(SEED_NEWS);
    }
    return JSON.parse(raw);
  } catch (e) {
    return structuredClone(SEED_NEWS);
  }
}

function saveNews(news) {
  localStorage.setItem(NEWS_KEY, JSON.stringify(news));
}

/* ---------------- Profile ---------------- */

const PROFILE_KEY = "canyaman_profile_v2";

const SEED_PROFILE = {
  bio:
    "Can Yaman was born on November 8, 1989, in Suadiye, Istanbul, Turkey. Long before the film sets and magazine covers, he was raised on a simple idea passed down by his family: that success only means something if it's shared.\n\nThat philosophy followed him through a law degree, an international acting career spanning television dramas watched across Europe, the Middle East and Latin America, and now into the founding of Can Yaman Foundation — a charity built around the three causes he cares about most: children's welfare, disaster relief, and community development.",
};

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(SEED_PROFILE));
      return structuredClone(SEED_PROFILE);
    }
    return { ...structuredClone(SEED_PROFILE), ...JSON.parse(raw) };
  } catch (e) {
    return structuredClone(SEED_PROFILE);
  }
}

function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

/* ---------------- Donation settings ---------------- */

const DONATION_SETTINGS_KEY = "canyaman_donation_settings_v2";

const SEED_DONATION_SETTINGS = {
  contactEmail: "donations@canyamanfoundation.org",
  methods: {
    bank: {
      enabled: true,
      label: "Bank Transfer",
      bankName: "First National Bank of Istanbul",
      accountName: "Can Yaman Foundation",
      accountNumber: "TR33 0006 1005 1978 6457 8413 26",
      swiftCode: "FNBITRIS",
    },
    paypal: {
      enabled: true,
      label: "PayPal",
      paypalEmail: "donations@canyamanfoundation.org",
    },
    bitcoin: {
      enabled: true,
      label: "Bitcoin",
      walletAddress: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    },
  },
};

function loadDonationSettings() {
  try {
    const raw = localStorage.getItem(DONATION_SETTINGS_KEY);
    if (!raw) {
      localStorage.setItem(DONATION_SETTINGS_KEY, JSON.stringify(SEED_DONATION_SETTINGS));
      return structuredClone(SEED_DONATION_SETTINGS);
    }
    return { ...structuredClone(SEED_DONATION_SETTINGS), ...JSON.parse(raw) };
  } catch (e) {
    return structuredClone(SEED_DONATION_SETTINGS);
  }
}

function saveDonationSettings(settings) {
  localStorage.setItem(DONATION_SETTINGS_KEY, JSON.stringify(settings));
}
