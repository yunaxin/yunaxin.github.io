export const siteConfig = {
  name: "Amelia Oo",
  title: "Data Science @ UC San Diego · Class of 2028",
  description:
    "Portfolio of Amelia Oo, a data science student at UC San Diego focused on machine learning and data analysis",
  accentColor: "#B76D86", // brand rose; also drives the canvas + cursor (other colors live in src/styles/global.css)
  photo: "/my_photo.jpg", // file lives in /public
  social: {
    email: "aoo@ucsd.edu",
    linkedin: "https://www.linkedin.com/in/nann-su-mon-oo",
    github: "https://github.com/yunaxin",
    twitter: "", // optional, leave empty to hide
  },
  // Separate paragraphs with a blank line
  aboutMe: `I like using data to figure out what’s really going on and what we can do about it. Recently, I’ve been getting more into machine learning and AI agents, while also becoming interested in the ethical side of AI and how these technologies affect society.

Outside of school, I love traveling, trying new food spots, and catching sunsets. I’m also into fashion and styling, and I’m always up for a good K-drama recommendation.

I’m actively looking for Summer 2027 internships in data analytics, data science, or applied AI/ML. Feel free to reach out!`,
  skills: [
    "Python",
    "SQL",
    "R",
    "Java",
    "C++",
    "JavaScript",
    "scikit-learn",
    "XGBoost",
    "PyTorch",
    "pandas",
    "NumPy",
    "Plotly",
    "Tableau",
    "Streamlit",
    "Docker",
    "Google Cloud Platform",
    "Git/GitHub",
  ],
  // ---- Homepage copy (wording comes from the original intro paragraphs) ----
  intro:
    "I like using data to figure out what’s really going on and what we can do about it.",
  focus: ["Data analytics", "Machine learning", "Applied AI"], // small line under the title
  availability: "Seeking Summer 2027 internships", // hero status pill
  beyondData: {
    text: "Outside of school, I love traveling, trying new food spots, and catching sunsets. I’m also into fashion and styling, and I’m always up for a good K-drama recommendation.",
    interests: ["Traveling", "New food spots", "Sunsets", "Fashion & styling", "K-dramas"],
    // Add photos later, e.g. photos: [{ src: "/beyond/sunset.jpg", alt: "Sunset in San Diego" }]
    photos: [] as { src: string; alt: string }[],
  },
  connect:
    "I’m actively looking for Summer 2027 internships in data analytics, data science, or applied AI/ML. Feel free to reach out!",
  // "Currently Exploring": the Present research role is pulled from `experience` automatically.
  exploring: [
    {
      label: "Learning",
      text: "Getting more into machine learning and AI agents, while also becoming interested in the ethical side of AI and how these technologies affect society.",
    },
  ],
  // Homepage toolkit: built from `skills` above plus tools used in the projects and experience below
  toolkit: [
    { category: "Programming Languages", items: ["Python", "SQL", "R", "Java", "C++", "JavaScript", "TypeScript"] },
    { category: "Machine Learning & AI", items: ["scikit-learn", "XGBoost", "LightGBM", "PyTorch", "Google ADK", "Gemini"] },
    { category: "Data Analysis & Visualization", items: ["pandas", "NumPy", "SciPy", "seaborn", "Plotly", "Tableau", "D3.js"] },
    { category: "Tools & Infrastructure", items: ["Streamlit", "FastAPI", "Docker", "Google Cloud Platform", "Modal", "Git/GitHub"] },
  ],
  // Per-project fields (all optional except name/description):
  //   fields: categories for the filter; the FIRST one is the primary category (cover color + label)
  //           "Machine Learning" | "Applied AI" | "Data Analytics" | "Data Visualization" | "Research" | "Hackathons"
  //   featured: true  -> shown first on the Projects page (also on the homepage "Selected Work" unless `homepage` says otherwise)
  //   homepage: true / false  -> optional override for the homepage "Selected Work" only
  //   result: { value, label } -> one verified metric, shown on the card (only use numbers already stated in the description)
  //   thumbnail + thumbnailAlt -> real screenshot/chart in /public (e.g. "/projects/spotify.png"). Without one, a typographic cover is used.
  //   caseStudy: {...} -> publishes /projects/<slug>/ (see src/components/CaseStudy.astro for the supported sections)
  // type: "Coursework" | "Student Org" | "Client Project" | "Externship" | "Hackathon"  (shown first in the card label)
  // context: the specific course code / org / event name (optional, shown after the type)
  projectsIntro:
    "A selection of things I’ve built across data science, machine learning, data analytics, and applied AI, from coursework and student organizations to hackathons and externships.",
  projects: [
    {
      name: "Spotify Popularity Prediction",
      homepage: true,
      type: "Coursework",
      context: "DSC 80",
      fields: ["Machine Learning"],
      description:
        "Predicts whether a song will be popular from its audio features, using a Random Forest trained on 114K tracks and improved through feature engineering and tuning.",
      result: { value: "0.745", label: "F1 score, up from 0.630" },
      date: "Mar - Jun 2026",
      team: 2,
      links: [
        { type: "website", url: "https://yunaxin.github.io/Spotify_Predictive_Model/" },
        { type: "code", url: "https://github.com/yunaxin/Spotify_Predictive_Model" },
      ],
      skills: ["Python", "pandas", "scikit-learn", "Plotly"],
    },
    {
      name: "Building Damage Classifier",
      featured: true,
      type: "Student Org",
      context: "ACM AI",
      fields: ["Machine Learning", "Applied AI"],
      description:
        "Classifies how badly buildings were damaged in a disaster from before and after images with a web prototype for interactive damage assessment.",
      result: { value: "0.76", label: "validation macro F1" },
      date: "Jul - Sep 2026",
      team: 5,
      links: [
        { type: "demo", url: "https://mindpretzel1--building-damage-classifier-128-fastapi-app.modal.run" },
      ],
      skills: ["Python", "PyTorch", "ResNet-18", "FastAPI", "Modal"],
    },
    {
      name: "Air Quality & Respiratory Health",
      type: "Coursework",
      context: "MATH 189",
      fields: ["Data Analytics"],
      description:
        "Studies how air quality relates to respiratory deaths across U.S. counties using a regression model, with extreme-pollution days among the strongest predictors.",
      result: { value: "0.92", label: "test R²" },
      date: "Jan - Mar 2026",
      team: 4,
      links: [
        { type: "code", url: "https://github.com/yunaxin/air-quality-health-analysis" },
      ],
      skills: ["Python", "pandas", "NumPy", "seaborn", "Regression"],
    },
    {
      name: "Breast Cancer & Socioeconomic Factors",
      homepage: false,
      featured: true,
      type: "Externship",
      context: "TruBridge (via Extern)",
      fields: ["Data Analytics", "Data Visualization"],
      description:
        "Analyzed how county-level socioeconomic factors relate to late-stage breast cancer in women under 50 across California, and built an interactive dashboard to explore the results.",
      result: { value: "0.46", label: "model R² · poverty rate was the strongest predictor" },
      date: "Jan - Mar 2026",
      team: 1,
      links: [
        { type: "website", url: "https://yunaxin.github.io/healthcare-analytics-externship/dashboard/index.html" },
        { type: "code", url: "https://github.com/yunaxin/healthcare-analytics-externship" },
      ],
      skills: ["Python", "pandas", "Seaborn", "Regression", "Hypothesis Testing"],
    },
    {
      name: "Bikewatching",
      type: "Coursework",
      context: "DSC 106",
      fields: ["Data Visualization"],
      description:
        "An interactive map of Boston bike traffic across the day, with a time slider to see how busy each Bluebikes station gets.",
      date: "Nov 2026",
      team: 1,
      links: [
        { type: "website", url: "https://yunaxin.github.io/bike-watching/" },
        { type: "code", url: "https://github.com/yunaxin/bike-watching" },
      ],
      skills: ["JavaScript", "D3.js", "Mapbox"],
    },
    {
      name: "Ocean Heat & Rain",
      featured: true,
      type: "Coursework",
      context: "DSC 106",
      fields: ["Data Visualization"],
      description:
        "An interactive data story showing how warming oceans lead to heavier rainfall, using CMIP6 climate model data (1850–2014). Features a rotating globe comparing warming across cities and ocean regions, plus sliders and scatter plots showing that warmer-than-usual ocean years bring more evaporation, water vapor and rain.",
      date: "Sep - Dec 2026",
      team: 4,
      links: [
        { type: "website", url: "https://ellali86.github.io/final-project/" },
      ],
      skills: ["Data Visualization", "Climate Data", "D3.js", "Python"],
    },
    {
      name: "Super Bowl Advertising Impact",
      type: "Coursework",
      context: "COGS 108",
      fields: ["Data Analytics"],
      description:
        "Measured whether Super Bowl ads move public attention and stock performance for brands like Coca-Cola and Pepsi, using Google Trends and Yahoo Finance data (2016–2025) with time-series and volatility analysis.",
      result: { value: "p > 0.05", label: "ads didn’t significantly move stock returns or volatility; search spikes were inconsistent" },
      date: "Sep - Dec 2025",
      team: 5,
      links: [
        { type: "video", url: "https://youtu.be/nNGhUMErO2Q" },
        { type: "code", url: "https://github.com/yunaxin/superbowl_advertising_analysis" },
      ],
      skills: ["Python", "pandas", "SciPy", "Hypothesis Testing", "Time Series"],
    },
    {
      name: "Agent Courtroom",
      featured: true,
      type: "Hackathon",
      fields: ["Applied AI", "Machine Learning", "Hackathons"],
      description:
        "Monitors long-running AI agents for looping, stalled progress, and overspending. When an issue is detected, three AI agents (Prosecutor, Defense, and Judge) review the worker’s activity and decide whether it should continue, change direction, escalate to a human, or stop.",
      date: "Oct 2026",
      team: 3,
      links: [
        { type: "demo", url: "https://agent-courtroom.vercel.app/" },
        { type: "code", url: "https://github.com/Allghelierce/Agent-Courtroom" },
      ],
      skills: ["Python", "TypeScript", "AI Agents", "Groq"],
    },
    {
      name: "TimeCatter",
      type: "Hackathon",
      fields: ["Hackathons"],
      description:
        "A desk companion inspired by virtual pets. An Arduino and a small LCD screen show your schedule and remind you of tasks with a cat meow.",
      date: "Jun 2024",
      team: 4,
      links: [
        { type: "website", url: "https://devpost.com/software/smart-calendar-assistant" },
        { type: "code", url: "https://github.com/HJINY007/TimeCatter" },
      ],
      skills: ["Arduino", "Python"],
    },
  ],
  experienceIntro: "The research, internships, teaching and leadership roles I’ve taken on along the way.",
  // Optional per-entry display fields (the full original `bullets` always stay here as the source of truth):
  //   tags          the most relevant technologies/skills named in the description
  //   metrics       [{ value, label }] verified numbers shown in a compact row; they replace quantitative bullets
  //   metricsNote   one shared caption that keeps the evaluation context for the metrics
  //   brief         the (up to) two short bullets shown by default; with `brief`, the full `bullets` are NOT displayed
  //   originalSummary / originalBullets  earlier wording kept for reference only (never displayed)
  //   details       extra technical info shown when expanded (string, or { text, planned: true } for planned work)
  //   highlights    alternative to `brief`: indexes of existing bullets shown by default; the rest show when expanded
  //   planned       with `highlights`: bullet indexes labelled "Planned"
  //   order         optional number; roles that both have one are sorted by it (lowest first) instead of by date
  //   relatedProject  name of a project that has a caseStudy; adds a "Related project" link
  experience: [
    {
      company: "Halıcıoğlu Data Science Institute & Data Science Alliance",
      category: "work",
      title: "Undergraduate Researcher",
      tags: ["Research", "Survival Analysis", "EDA"],
      highlights: [0, 1], // bullets shown by default; the rest show under "View technical details"
      planned: [2], // bullet indexes (0-based) labelled "Planned"
      location: "San Diego, CA",
      dateRange: "Oct 2026 - Present",
      summary:
        "Working on a research project to support San Diego Rescue Mission’s Mission Academy by identifying early-warning signals of student withdrawal and exploring when interventions may be most effective.",
      bullets: [
        "Reviewing literature on student retention and survival analysis",
        "Developing a survival analysis framework by examining missing data, censoring, and potential sources of bias",
        "Exploring how research findings could inform a future dashboard to help staff prioritize student check-ins",
      ],
      // Previous wording, kept for reference (not displayed)
      originalSummary:
        "Currently working on a research project to support San Diego Rescue Mission’s Mission Academy by studying student withdrawal and potential early-warning signals.",
      originalBullets: [
        "Reviewing literature on student retention and survival analysis to help shape the study.",
        "Scoping an analysis of program records to investigate when students withdraw and what signals may be associated with withdrawal.",
        "Exploring how the research could inform a future dashboard for staff to review student information and prioritize check-ins.",
      ],
    },
    {
      company: "Vaccine Genie",
      category: "work",
      title: "AI/ML Intern",
      tags: ["Gemini", "Google ADK", "FastAPI", "Llama 4", "AI Agents"],
      metrics: [
        { value: "99.4%", label: "Gemini" },
        { value: "99.0%", label: "Llama 4" },
      ],
      metricsNote:
        "Agreement with rule-based reference results. Gemini and Llama 4 were benchmarked separately on the same 500 California immunization checks (50 synthetic records).",
      brief: [
        "Implemented the agent using Gemini and Google ADK, with a local FastAPI endpoint for normalizing and validating incoming records",
        "Encoded California and Washington school-entry requirements as JSON rules, with Python tools that check vaccination ages, dose intervals, and dose-reduction exceptions",
      ],
      details: [
        "Evaluated the rules on 36 edge cases, ran regression checks on 113 synthetic records across both states, and tested the agent with a free-text immunization history",
      ],
      location: "Remote",
      dateRange: "Jun 2026 - Oct 2026",
      summary:
        "Developed an AI agent prototype that checks immunization records against California and Washington school-entry requirements and explains when follow-up is needed.",
      bullets: [
        "Implemented the agent using Gemini and Google ADK, with a local FastAPI endpoint for normalizing and validating incoming records",
        "Encoded California and Washington school-entry requirements as JSON rules, with Python tools that check vaccination ages, dose intervals, and dose-reduction exceptions, allowing the agent to explain which requirements were met and when follow-up was due",
        "Benchmarked Gemini and Llama 4 separately on the same 500 California immunization checks across 50 synthetic records, achieving 99.4% and 99.0% agreement with rule-based reference results, respectively",
        "Evaluated the rules on 36 edge cases, ran regression checks on 113 synthetic records across both states, and tested the agent with a free-text immunization history",
      ],
    },
    {
      company: "IDXExchange",
      category: "work",
      title: "Data Science Intern",
      tags: ["Python", "XGBoost", "Streamlit", "Feature Engineering"],
            metrics: [
        { value: "311K", label: "home sales" },
        { value: "0.817", label: "R²" },
        { value: "11.9%", label: "median error" },
      ],
            metricsNote:
        "Single-family home sales, filtered from approximately 640K MLS records. R² and median error are for tuned XGBoost on a held-out month of nearly 12K sales (linear regression: 22.9% median error).",
      highlights: [0, 3], // bullets shown by default; the rest show under "View technical details"
      location: "Remote",
      dateRange: "Jun 2026 - Sep 2026",
      summary:
        "Developed a home price predictor using California MLS data, examining how prediction errors varied by price range and how location features affected accuracy.",
      bullets: [
        "Built a Python pipeline to filter MLS records into single-family home sales, using only training data to determine outlier cutoffs and missing-value imputation",
        "Compared five regression models (Linear Regression, Decision Tree, Random Forest, XGBoost, LightGBM); tuned XGBoost performed best",
        "Improved linear regression R² from 0.42 to 0.61 by incorporating location features and analyzed prediction errors across five price tiers",
        "Deployed a Streamlit app using a separate gradient boosting model to estimate home prices from seven user inputs",
      ],
      // Previous wording, kept for reference (not displayed)
            originalBullets: [
        "Built a Python pipeline to filter approximately 640K MLS records into 311K single-family home sales, using only training data to determine outlier cutoffs and missing-value imputation.",
        "Compared five regression models (Linear Regression, Decision Tree, Random Forest, XGBoost, LightGBM) on a held-out month of nearly 12K sales; tuned XGBoost performed best, with an R² of 0.817 and an 11.9% median error versus 22.9% for linear regression.",
        "Improved linear regression R² from 0.42 to 0.61 by incorporating location features and analyzed prediction errors across five price tiers.",
        "Deployed a Streamlit app that estimates sale prices from seven location and property inputs, powered by a separate gradient boosting model that achieved an R² of 0.826 on the same held-out month.",
      ],
            links: [
        { label: "Streamlit app", url: "https://idx-home-price-predictor.streamlit.app" },
      ],
    },
    {
      company: "IDXExchange",
      category: "work",
      title: "Data Analyst Intern",
      tags: ["Python", "Pandas", "Tableau", "Data Analysis", "Data Visualization"],
      highlights: [0, 3], // bullets shown by default; the rest show under "View technical details"
      location: "Remote",
      dateRange: "Mar 2026 - Jun 2026",
      summary:
        "Analyzed California MLS listing and transaction data using Python and Tableau to understand housing market trends and competitive activity.",
      bullets: [
        "Automated the aggregation of monthly MLS files from January 2024 onward, consolidating 386K residential sales records",
        "Performed exploratory data analysis and data validation to identify missing values, inconsistencies, and potential outliers",
        "Engineered housing market metrics, including price per square foot and sale-to-original-list price ratio, and incorporated monthly mortgage rates from FRED",
        "Built interactive Tableau dashboards to visualize median sale prices, days on market, listing and sales volumes, and agent and office performance across geographic areas",
      ],
      // Previous wording, kept for reference (not displayed)
            originalBullets: [
        "Automated the aggregation of monthly MLS files from January 2024 onward, consolidating 386K residential sales records while checking for missing files and tracking record counts.",
        "Performed exploratory data analysis and data validation, examining missing values, inconsistent prices, invalid dates and coordinates, and identifying outliers using the interquartile range (IQR).",
        "Engineered housing market metrics, including price per square foot, sale-to-original-list price ratio, and listing-to-contract duration, and enriched the dataset with monthly mortgage rates from FRED.",
        "Developed interactive Tableau dashboards for market and competitive analysis, visualizing median sale prices, days on market, listing and sales volumes, and agent and office performance across geographic areas.",
      ],
            links: [
        { label: "Market dashboard", url: "https://public.tableau.com/app/profile/amelia.oo/viz/IDXMarketAnalysisDashboard/Story1" },
        { label: "Competitive dashboard", url: "https://public.tableau.com/app/profile/amelia.oo/viz/IDX_Competitive_Analysis/TopListingAgents" },
      ],
    },
    {
      company: "UC San Diego, Department of Mathematics",
      category: "parttime",
      title: "Fiscal Support Assistant",
      tags: ["Excel", "UCPath"],
      location: "San Diego, CA",
      dateRange: "Aug 2026 - Present",
      summary:
        "Support the department's fiscal operations, primarily focusing on salary funding and financial recordkeeping.",
      bullets: [
        "Process 20+ UCPath funding entries and salary cost transfers monthly, up to $100K per month, in collaboration with fund managers",
        "Track salary funding in Excel and reconcile entries against financial system records to identify discrepancies",
      ],
    },
    {
      company: "Foothill-De Anza Community College District",
      category: "parttime",
      title: "Cashier",
      tags: ["Customer Service"],
      location: "Cupertino, CA",
      dateRange: "Oct 2024 - Jun 2025",
      summary: "Worked the cashier’s window, assisting students with payment-related questions and inquiries.",
      brief: [
        "Processed cash, credit card, and check payments with zero discrepancies",
        "Maintained accurate records of daily financial transactions",
      ], // the original `bullets` below are kept as the source
      bullets: [
        "Processed cash, credit card, and check payments with zero discrepancies",
        "Maintained accurate records of daily financial transactions",
        "Assisted students with payment-related questions and inquiries at the cashier's window",
      ],
    },
    {
      company: "UC San Diego",
      category: "volunteer",
      title: "Undergraduate Peer Learning Assistant",
      tags: ["Teaching", "Public Speaking", "Statistics"],
      highlights: [0, 1],
      location: "San Diego, CA",
      dateRange: "Mar 2026 - Jun 2026",
      summary:
        "Supported COGS 9: Introduction to Data Science through discussion sections and course support.",
      bullets: [
        "Co-led weekly discussion sections of 30+ students with the course TA, preparing slides and interactive polls to reinforce course concepts",
        "Held office hours to help students with concepts such as hypothesis testing and A/B testing",
        "Assisted with exam administration and grading logistics",
      ],
    },
    {
      company: "De Anza College",
      category: "volunteer",
      title: "Teaching Assistant",
      tags: ["Python"],
      location: "Remote",
      dateRange: "Apr 2024 - Jun 2024",
      summary: "Teaching assistant for an introductory Python course.",
      brief: ["Helped students with debugging, assignments and technical support"], // original `bullets` below are kept as the source
      bullets: [
        "Helped students in an introductory Python course with debugging, assignments and technical support",
      ],
    },
    {
      company: "De Anza Inter Club Council (ICC)",
      category: "leadership",
      title: "Chair of Finance",
      tags: ["Budget Management", "Financial Policy"],
      order: 1, // optional: overrides the newest-first order between roles that both have an order
      highlights: [0, 2],
      location: "Cupertino, CA",
      dateRange: "Jan 2024 - Jun 2025",
      summary: "Oversaw funding and financial policy for the student-led governing body of De Anza College’s clubs.",
      bullets: [
        "Managed a $30K annual budget supporting 80+ active clubs and reviewed 50+ funding applications for approval",
        "Led the first update to the ICC financial code in 5 years, revising funding rules and reimbursement processes, and delivered a financial orientation to clarify funding procedures for all student clubs",
        "Served on the executive board, progressing from intern to Vice Chair of Finance, then to elected Chair of Finance",
      ],
    },
    {
      company: "Mentors @ De Anza",
      category: "leadership",
      title: "Vice Chair of Marketing & Content",
      tags: ["Marketing", "Event Planning"],
      order: 2, // optional: overrides the newest-first order between roles that both have an order
      location: "Cupertino, CA",
      dateRange: "Jul 2024 - Jun 2025",
      bullets: [
        "Designed marketing materials and supported outreach through social media and campus events",
        "Supported mentor-mentee pairings, workshops and events",
      ],
    },
    {
      company: "De Anza World Languages Club",
      category: "leadership",
      title: "Marketing Officer",
      location: "Cupertino, CA",
      dateRange: "Jan 2024 - Jun 2024",
      bullets: [
        "Created social media posts and video content for the club",
        "Helped organize meetings and cultural events promoting language learning",
      ],
    },
  ],
  honors: [
    {
      title: "IGCSE Honors",
      issuer: "Zenith International Education Center",
      date: "Dec 2022",
      description: "Achieved A* grades in all eight IGCSE subjects.",
    },
    {
      title: "Certificate of Excellence",
      issuer: "Pearson Education Asia",
      date: "Jun 2022",
    },
  ],
  education: [
    {
      school: "University of California, San Diego",
      degree: "B.S. in Data Science, Minor in Business Analytics",
      dateRange: "Expected Mar 2028",
      achievements: [],
      coursework: [
        "Machine Learning",
        "Exploratory Data Analysis & Inference",
        "Statistical Methods",
        "Theoretical Foundations of Data Science I & II",
      ],
    },
    {
      school: "De Anza College",
      degree: "Associate in Science in Mathematics for Transfer",
      honors: "Magna Cum Laude",
      dateRange: "Sep 2023 - Jun 2025",
      achievements: ["Dean's List, 2023–2025"],
    },
  ],
};
