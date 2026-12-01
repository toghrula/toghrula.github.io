/* =====================================================================
   TOGHRUL AGHBABALI — WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update your website.
   Every section of the page is generated from the data below.

   Rules of thumb:
   • Text goes inside quotes: "like this".
   • Items in a list are separated by commas. A trailing comma is fine.
   • To add something, copy one { ... } block in the right list and edit it.
   • To remove something, delete its whole { ... } block (or line).
   • Leave a field empty ("" or []) if it does not apply.
   • Dates for talks are written "YYYY-MM" (e.g. "2026-12"). Talks in the
     current month or later are labelled "Upcoming" automatically.
   ===================================================================== */

const SITE = {

  /* ---------- Identity ---------- */
  name: "Toghrul Aghbabali",
  title: "PhD Student in Finance",
  institution: "School of Management, University at Buffalo (SUNY)",
  location: "Buffalo, NY",
  email: "toghrula@buffalo.edu",
  // Header photos (swipe / arrows). Caption is optional. [] hides the area.
  photos: [
    { src: "fma2025.jpg",  caption: "Discussant, FMA Annual Meeting, Vancouver, 2025" },
    { src: "photo.jpg",    caption: "Presenting “Augmentation Versus Substitution”" },
  ],
  cvFile: "Toghrul%20CV%20Oct26.pdf",   // CV PDF in this folder; "" hides the button

  // Profile links. Icons: "ssrn", "scholar", "linkedin", "github", "twitter", "orcid", "email", "link".
  links: [
    { label: "SSRN",           url: "",  icon: "ssrn" },
    { label: "Google Scholar", url: "",  icon: "scholar" },
    { label: "LinkedIn",       url: "https://www.linkedin.com/in/toghrul-aghbabali-bbb911198/", icon: "linkedin" },
  ],

  /* ---------- Home / About ---------- */
  tagline: "Market microstructure · Generative AI in finance · Retail trading",

  about: [
    "Hello! Welcome to my webpage :) I am a third-year PhD student in Finance at the School of Management, University at Buffalo (SUNY). My research sits at the intersection of market microstructure and the economics of artificial intelligence: how large language models and generative AI reshape information processing, trading, and price formation in financial markets, and how firms and investors are affected by their adoption.",
    "Before Buffalo, I earned an M.S. in Finance from the George Washington University, and prior to that dual bachelor's degrees from SUNY New Paltz and Istanbul Technical University. Outside research, I mentor high-school students on AI and financial literacy, and I was glad to help coordinate a UB executive AI training program with Azerbaijan's National Artificial Intelligence Center.",
  ],

  interests: [
    "Market microstructure",
    "Generative AI and large language models in finance",
    "Retail trading and investor behavior",
    "Information processing and price discovery",
    "Empirical asset pricing",
  ],

  /* ---------- News (short, newest first; keep 3–5 items) ---------- */
  news: [
    { when: "Jan 2027", text: "Presenting at the AFA PhD Poster Session." },
    { when: "Dec 2026", text: "Serving as session chair and discussant at the FMA Asia & Pacific Conference in Auckland, where I also present “When AI Reads Financial Statements.”" },
    { when: "Dec 2026", text: "“When AI Reads Financial Statements” will also be presented by my co-authors at the Massey Sustainable Finance Conference (Queenstown) and the New Zealand Finance Meeting (Auckland)." },
    { when: "2026",     text: "Received the Mark Diamond Research Grant ($4,000), University at Buffalo." },
  ],

  /* ---------- Research ---------- */
  // "id" links a paper to its talks below. status: "Working Paper", "Under Review",
  // "Revise & Resubmit", "Forthcoming", "Published" (add "journal" for published work).
  papers: [
    {
      id: "aireads",
      title: "When AI Reads Financial Statements: The Effects of ChatGPT on Trading and Price Dynamics",
      coauthors: "with Kee H. Chung and Sahn-Wook Huh",
      date: "December 2025",
      status: "Working Paper",
      ssrn: "https://ssrn.com/abstract=5985874",
      abstract: "We examine whether generative AI reduces information asymmetry by lowering costs of processing public information. Using ChatGPT’s release as a shock and a new metric (ISA) capturing how much ChatGPT helps uninformed investors learn from financial statements, we find that high-ISA firms experience declines in adverse selection, informed trading, and volatility, and improvements in price efficiency and liquidity. Retail and non-retail absolute order imbalances rise similarly, consistent with a more uniform interpretation of information. Using an occupation-based index (IPI), we also find larger declines in informed trading for firms with more information-processable business activities. AI tools democratize information processing and improve market quality.",
      award: "Outstanding Paper Award for Overseas Scholars — Joint Conference of the Allied Korean Finance Associations (AKFA), Seoul, May 2026",
      notes: [
        "Featured in <a href=\"https://www.zertifikateberater.de/magazin/26-01\" target=\"_blank\" rel=\"noopener\">Der Zertifikateberater</a> and <a href=\"https://management.buffalo.edu/about/highlights/ai-in-the-ub-school-of-management/when-ai-reads-fine-print-markets-shift.html\" target=\"_blank\" rel=\"noopener\">AI in the UB School of Management</a>",
      ],
    },
    {
      id: "augsub",
      title: "Augmentation Versus Substitution: Asymmetric Effects of Generative AI on Firm Performance and Share Prices",
      coauthors: "with Kee H. Chung",
      date: "March 2026",
      status: "Working Paper",
      ssrn: "https://ssrn.com/abstract=6300040",
      abstract: "We distinguish two channels through which generative AI affects firm value: augmenting human expertise and substituting for human labor. Using task-level exposure measures from O*NET and the release of ChatGPT as an information shock, we find that augmentation increases operating profitability, labor productivity, and abnormal stock returns. By contrast, substitution effects depend on task content: substituting routine cognitive tasks improves operating performance, whereas substituting non-routine analytical work reduces operating income per employee. In stock markets, augmentation exposure generates significant abnormal returns, whereas substitution generates no comparable premium. Short-selling behavior further corroborates the asymmetric valuation effects of augmentation and AI substitution.",
      notes: [
        "Featured on the TU Dresden website",
      ],
    },
    {
      id: "whobenefits",
      title: "Who Benefits from Generative AI? Firm Performance and Valuation after ChatGPT",
      coauthors: "with Kee H. Chung",
      date: "May 2026",
      status: "Working Paper",
      ssrn: "",
      abstract: "We study the firm-level effects of generative AI using the release of ChatGPT as an exogenous shock. We construct a measure of Generative AI Benefit Potential (GBP) based on occupational work content and show that firms with higher GBP experience significant improvements in operating performance, productivity, and valuation, while reducing capital expenditures, R&D, and acquisitions. These effects are highly heterogeneous across work characteristics, with digital complementarity playing a central role. Stock returns reflect these gains only gradually, indicating delayed market learning. Our findings highlight how the composition of work content and absorptive capacity shape the economic impact of general-purpose technologies.",
      notes: [],
    },
    {
      id: "howsure",
      title: "How Sure Is the Machine? Extracting Economically Meaningful Signals from LLM Response Confidence",
      coauthors: "with Kee H. Chung",
      date: "July 2026",
      status: "Working Paper",
      ssrn: "",
      abstract: "",
      notes: [],
    },
    {
      id: "howto",
      title: "How to: Dynamic Reports and Reproducible Research",
      coauthors: "with Wan Soo Choi, Taihun Im, Dominik Rösch, and Prince Roy",
      date: "July 2025",
      status: "Working Paper",
      ssrn: "https://ssrn.com/abstract=5341980",
      abstract: "",
      notes: [],
    },
  ],

  /* ---------- Talks ---------- */
  // date: "YYYY-MM". paper: the paper's "id" above (optional). note: optional.

  // Presentations I gave (or will give) myself.
  presentations: [
    { date: "2027-01", venue: "AFA PhD Poster Session", place: "Washington, DC", paper: "aireads", note: "Poster" },
    { date: "2026-12", venue: "FMA Asia & Pacific Conference", place: "Auckland, New Zealand", paper: "aireads" },
    { date: "2026-10", venue: "3rd AI in Finance Conference", place: "Montreal, Canada", paper: "howsure" },
    { date: "2026-09", venue: "3rd Conference on AI in Finance, TUD Dresden University of Technology", place: "Dresden, Germany", paper: "augsub" },
  ],

  // Presentations of our joint papers given by co-authors.
  coauthorPresentations: [
    { date: "2026-12", venue: "New Zealand Finance Meeting & Derivative Markets Conference", place: "Auckland, New Zealand", paper: "aireads" },
    { date: "2026-12", venue: "Massey Sustainable Finance Conference", place: "Queenstown, New Zealand", paper: "aireads", url: "https://masseysfc2026.org/Schedule" },
    { date: "2026-06", venue: "Yonsei University and Sungkyunkwan University (SKKU)", place: "Korea", paper: "augsub", note: "Seminars" },
    { date: "2026-05", venue: "Joint Conference of the Allied Korean Finance Associations (AKFA)", place: "Seoul, Korea", paper: "aireads", note: "Outstanding Paper Award" },
  ],

  // Session chair and discussant roles.
  discussant: [
    { date: "2026-12", role: "Session Chair & Discussant", venue: "FMA Asia & Pacific Conference", place: "Auckland, New Zealand" },
    { date: "2026-10", role: "Discussant", venue: "3rd AI in Finance Conference", place: "Montreal, Canada" },
    { date: "2026-09", role: "Discussant", venue: "3rd Conference on AI in Finance, TUD Dresden University of Technology", place: "Dresden, Germany" },
    { date: "2025-10", role: "Discussant", venue: "FMA Annual Meeting", place: "Vancouver, Canada" },
  ],

  /* ---------- Honors, awards & grants ---------- */
  // kind: "Grant", "Award", "Scholarship", "Honor" (shown as a small label).
  awards: [
    { year: "2026", kind: "Grant", text: "Mark Diamond Research Grant, University at Buffalo ($4,000)" },
    { year: "2026", kind: "Award", text: "Outstanding Paper Award for Overseas Scholars, Allied Korean Finance Associations (AKFA) Joint Conference, Seoul" },
    { year: "2026", kind: "Mentoring", text: "Mentor, <a href=\"https://isef.net/project/sftd048t-ai-and-financial-literacy\" target=\"_blank\" rel=\"noopener\">“AI and Financial Literacy”</a> high-school project — 3rd place nationally; Microsoft Special Award, International Science Education Fair, Arizona" },
    { year: "2024", kind: "Award", text: "Charles and Florence Diehl “Finance Student of the Year” Prize, George Washington University" },
    { year: "2024", kind: "Honor", text: "Beta Gamma Sigma, GWU chapter" },
    { year: "2022", kind: "Honor", text: "First in Class, SUNY New Paltz (summa cum laude) and Istanbul Technical University" },
    { year: "2018–2022", kind: "Scholarship", text: "Full merit-based scholarship, SUNY New Paltz" },
  ],

  /* ---------- Teaching ---------- */
  teaching: [
    {
      institution: "University at Buffalo, School of Management",
      role: "Graduate Teaching Assistant, Department of Finance",
      period: "August 2024 – present",
      courses: [
        "MGF 405",
        "MGF 403",
        "MGF 633 (MBA)",
      ],
    },
    {
      institution: "The George Washington University, School of Business",
      role: "Graduate Teaching Assistant, Department of Finance",
      period: "January 2023 – May 2024",
      courses: [
        "Intermediate Finance",
        "Financial Management",
        "Advanced Financial Management",
        "Corporate Finance",
      ],
    },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "Ph.D. in Finance",
      school: "University at Buffalo (SUNY), School of Management",
      place: "Buffalo, NY",
      year: "Expected 2029",
      notes: [
        "Graduate Research and Teaching Assistant; award recipient",
        "Research focus: market microstructure, machine learning and AI in finance, retail trading",
      ],
    },
    {
      degree: "M.S. in Finance",
      school: "The George Washington University, School of Business",
      place: "Washington, DC",
      year: "2024",
      notes: [
        "GPA 4.00; merit-based scholarship recipient",
        "Charles and Florence Diehl “Finance Student of the Year” Prize",
        "Beta Gamma Sigma",
      ],
    },
    {
      degree: "B.S. in General Business",
      school: "State University of New York at New Paltz, School of Business",
      place: "New Paltz, NY",
      year: "2022",
      notes: [
        "First in Class of 2022; GPA 3.96, summa cum laude",
        "Full merit-based scholarship recipient",
      ],
    },
    {
      degree: "B.S. in Management",
      school: "Istanbul Technical University, School of Business",
      place: "Istanbul, Turkey",
      year: "2022",
      notes: [
        "First in Class of 2022; GPA 3.68",
        "Dual-degree program with SUNY New Paltz",
      ],
    },
  ],

  /* ---------- Professional experience (non-academic) ---------- */
  experience: [
    {
      role: "Research Assistant, Department of Finance",
      org: "The George Washington University, School of Business",
      place: "Washington, DC",
      period: "May 2023 – May 2024",
      text: "Empirical research on portfolio selection using Python.",
    },
    {
      role: "Investment Evaluations Intern",
      org: "Entrepreneurship Development and Innovation Fund",
      place: "Baku, Azerbaijan",
      period: "January – April 2021",
      text: "Evaluated more than 20 business plans in support of the Fund's investment decisions.",
    },
    {
      role: "Risk Department Intern",
      org: "Bayegan Ltd",
      place: "Istanbul, Turkey",
      period: "August – December 2020",
      text: "Supported the risk manager with oil and gas futures hedging and industry research.",
    },
  ],

  /* ---------- Outreach ---------- */
  // "image" and "url" are optional.
  programs: [
    {
      title: "UB School of Management × NAIC Executive AI Training",
      role: "Helped coordinate",
      org: "UB School of Management and Azerbaijan's National Artificial Intelligence Center (NAIC)",
      place: "Baku, Azerbaijan",
      year: "2026",
      text: "I was glad to help coordinate between NAIC and the UB School of Management on a two-day training, led by UB faculty, for more than 180 executives and professionals from Azerbaijan's public and private sectors. The program covered AI applications in finance, accounting, supply chain management, and business analytics.",
      image: "naic-ub-baku.jpg",
      caption: "With the program team and UB faculty in Baku",
      url: "https://bit.ly/naic-buffalo-training",
      linkLabel: "UB School of Management announcement",
    },
  ],

  /* ---------- Writing & media ---------- */
  media: [
    {
      text: "Can Generative AI Disrupt Post-Earnings Announcement Drift (PEAD)?",
      outlet: "CFA Institute — Enterprising Investor",
      url: "https://blogs.cfainstitute.org/investor/2025/04/22/can-generative-ai-disrupt-post-earnings-announcement-drift-pead/",
    },
    {
      text: "Research featured in Der Zertifikateberater (issue 26-01)",
      outlet: "Der Zertifikateberater",
      url: "https://www.zertifikateberater.de/magazin/26-01",
    },
    {
      text: "Listed among the Top 10 Most-Read Enterprising Investor Blogs (Q1 2026)",
      outlet: "CFA Institute — Enterprising Investor",
      url: "https://rpc.cfainstitute.org/blogs/enterprising-investor/2026/top-10-most-read-q1-enterprising-investor-blogs",
    },
    {
      text: "Cognitive Surrender: AI and Investor Judgment",
      outlet: "The Evidence-Based Investor",
      url: "https://www.evidenceinvestor.com/post/cognitive-surrender-ai-investor-judgment",
    },
    {
      text: "When AI Reads the Fine Print, Markets Shift",
      outlet: "AI in the UB School of Management",
      url: "https://management.buffalo.edu/about/highlights/ai-in-the-ub-school-of-management/when-ai-reads-fine-print-markets-shift.html",
    },
  ],

  /* ---------- Memberships, certifications, skills, service ---------- */
  memberships: [
    "American Finance Association (2024– )",
    "Financial Management Association (2024– )",
    "Western Finance Association (2025– )",
  ],

  certifications: [
    "CFA Level I (2024)",
    "Securities Industry Essentials (SIE), FINRA (2024)",
    "Bloomberg Market Concepts (2024)",
    "Excel Skills for Business, Macquarie University (2021)",
  ],

  skills: [
    "Python", "R", "SAS", "MATLAB", "WRDS / TAQ data",
  ],

  service: [
    "Participant, Market Microstructure Summer School, University of Edinburgh (2025)",
    "Volunteer, IMF Annual and Spring Meetings (2022, 2023)",
    "Executive Vice President, International Business Organization, GWU",
    "Vice President, Azerbaijani Student Association, GWU",
    "Senior Student Analyst, Hawk Investment Fund, SUNY New Paltz",
    "Volunteer teacher, Junior Achievement, Northeastern New York",
    "SUNY Campus Food Sustainability Ambassador",
    "Student Athletic Assistant, George Washington University",
  ],

  /* ---------- Outside work ---------- */
  hobbies: [
    "Soccer fan",
    "Skiing",
  ],

  /* ---------- Footer ---------- */
  footerNote: "Last updated December 2026",
};
