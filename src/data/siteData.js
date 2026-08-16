export const siteConfig = {
  brandName: "SIYAM AUTOMATION",
  owner: "Siyam",
  role: "Python & Web Automation Developer",
  positioning: "Custom Business Automation & Workflow Solutions",
  ctaText: "Find What I Can Automate",
  socials: {
    github: "https://github.com/siam-ahemd-2010",
    linkedin: "https://www.linkedin.com/in/mohammad-siyam-03026b336",
    email: "md.seam123321@gmail.com"
  }
};

export const problemAreas = [
  { id: 1, title: "Manual Website Research", icon: "Search", desc: "Navigating dozens of sites daily to grab key business info manually." },
  { id: 2, title: "Product Research", icon: "ShoppingBag", desc: "Scouring catalog pages manually to compile pricing and availability specs." },
  { id: 3, title: "Competitor Monitoring", icon: "TrendingUp", desc: "Continuously checking competitor storefronts for updates and stock shifts." },
  { id: 4, title: "Lead Research", icon: "Users", desc: "Digging through public profiles and sites to find direct contact vectors." },
  { id: 5, title: "Copy-Paste Work", icon: "Copy", desc: "Endlessly transferring text snippets from web browsers into central files." },
  { id: 6, title: "Excel Reporting", icon: "FileSpreadsheet", desc: "Stitching together unformatted daily metrics into presentable spreadsheets." },
  { id: 7, title: "Data Collection", icon: "Database", desc: "Aggregating disparate market data without structured output pipelines." },
  { id: 8, title: "Browser Tasks", icon: "Globe", desc: "Filling out repetitive multi-step forms across separate portal instances." }
];

export const solutionsData = [
  {
    id: "shopify",
    title: "SHOPIFY AUTOMATION",
    subtitle: "Product & Store Workflow Solutions",
    items: ["Product research", "Competitor monitoring", "Price tracking", "Product data collection", "Store workflows"]
  },
  {
    id: "ecommerce",
    title: "E-COMMERCE AUTOMATION",
    subtitle: "Market Intelligence & Operations",
    items: ["Competitor research", "Product tracking", "Market research", "Price comparison", "Reporting"]
  },
  {
    id: "seo",
    title: "SEO & OUTREACH AUTOMATION",
    subtitle: "Publisher & Site Qualification",
    items: ["Website research", "Publisher research", "Prospect research", "Website qualification", "Contact research", "Data organization"]
  },
  {
    id: "leadgen",
    title: "LEAD GENERATION",
    subtitle: "Public Business Data Processing",
    items: ["Prospect research", "Company research", "Public business data", "Lead qualification", "Data organization"]
  },
  {
    id: "browser",
    title: "BROWSER AUTOMATION",
    subtitle: "Multi-step Portal Workflows",
    items: ["Repetitive browser workflows", "Form processing", "Website interaction", "Multi-step workflows", "Data extraction"]
  },
  {
    id: "excel",
    title: "DATA & EXCEL AUTOMATION",
    subtitle: "Data Cleaning & Aggregation",
    items: ["Excel automation", "CSV processing", "Data cleaning", "Data aggregation", "Automated reporting"]
  }
];

export const projectExamples = [
  {
    id: "proj-1",
    tag: "Prototype",
    title: "WEBSITE RESEARCH AUTOMATION",
    input: "Excel website list",
    automationSteps: [
      "Research target websites automatically",
      "Collect page titles & meta descriptions",
      "Detect final destination URLs & redirects",
      "Discover contact pages and public contact details",
      "Verify live website HTTP status",
      "Clean & structure output"
    ],
    output: "Structured Excel report (.xlsx)",
    details: "Built to replace manual browsing. The script parses list targets using Playwright, handling dynamic JS renders and generating verified contact records direct to spreadsheet format."
  },
  {
    id: "proj-2",
    tag: "Demo",
    title: "E-COMMERCE COMPETITOR RESEARCH",
    input: "Competitor website targets",
    automationSteps: [
      "Extract product names and SKU references",
      "Capture real-time pricing and currency data",
      "Monitor stock availability flags",
      "Scrape targeted category structures",
      "Filter out duplicate listings"
    ],
    output: "Competitor research dataset (JSON / CSV)",
    details: "Runs scheduled browser automation loops that track market shifts continuously across specified e-commerce domains, writing structured raw records directly into data stores."
  },
  {
    id: "proj-3",
    tag: "Built Example",
    title: "WEBSITE STATUS MONITORING",
    input: "Bulk domain list (1,000+ entries)",
    automationSteps: [
      "Perform multi-threaded HTTP availability checks",
      "Record header response status codes",
      "Track full redirect pathways",
      "Log response timings and server headers",
      "Flag broken domains automatically"
    ],
    output: "Real-time Excel status dashboard",
    details: "Lightweight Python concurrency engine designed to audit massive URL sets fast without manual terminal checks or standard ping delays."
  },
  {
    id: "proj-4",
    tag: "Automation Project",
    title: "PRODUCT DATA EXTRACTION",
    input: "E-commerce product detail links",
    automationSteps: [
      "Extract title, specs, images, and descriptions",
      "Clean html tags & sanitize formatting",
      "Extract variant matrices (sizes, colors)",
      "Standardize currency values and numbers",
      "Validate schema parameters"
    ],
    output: "Clean Excel / CSV / JSON schema",
    details: "Extracts unstructured page elements across dynamic store layouts and normalizes them into importable catalogs for database or Shopify sync."
  }
];

export const whyUsCards = [
  { title: "WORKFLOW FIRST", text: "Understand the process before writing automation." },
  { title: "CUSTOM BUILT", text: "Build directly around your actual business workflow." },
  { title: "PRACTICAL", text: "Focus on useful, high-frequency repetitive processes." },
  { title: "HUMAN + AUTOMATION", text: "Automate repetitive work while keeping human judgment where needed." },
  { title: "STRUCTURED OUTPUT", text: "Turn raw browser data into clean, formatted formats." },
  { title: "CLEAR PROCESS", text: "Understand → Analyze → Build → Improve." }
];

export const techStackData = [
  { name: "Python", category: "Core Engine" },
  { name: "Playwright", category: "Browser Automation" },
  { name: "Selenium", category: "Browser Control" },
  { name: "Pandas", category: "Data Manipulation" },
  { name: "OpenPyXL", category: "Excel Processing" },
  { name: "Web Scraping", category: "Data Mining" },
  { name: "Browser Automation", category: "Workflow Execution" },
  { name: "APIs", category: "System Integration" },
  { name: "Excel / CSV", category: "Output Formats" },
  { name: "Git & GitHub", category: "Version Control" }
];

export const faqData = [
  {
    q: "Can you automate my existing workflow?",
    a: "Yes. I can review the workflow and identify which repetitive parts may be suitable for automation."
  },
  {
    q: "Can you automate Shopify tasks?",
    a: "Yes. Shopify and e-commerce workflows such as product research, competitor monitoring, data collection, and reporting can be evaluated for automation."
  },
  {
    q: "Can you automate e-commerce research?",
    a: "Yes. Product research, competitor research, pricing, availability, and website research workflows can potentially be automated depending on the data source and requirements."
  },
  {
    q: "Can you automate SEO research?",
    a: "Yes. Website research, prospect research, publisher research, qualification, contact data collection, and reporting are examples of workflows that can potentially be automated."
  },
  {
    q: "Can you automate browser-based tasks?",
    a: "Yes. Repetitive browser workflows with clearly defined steps can often be evaluated for automation."
  },
  {
    q: "Can you work with Excel?",
    a: "Yes. Automation can collect, process, clean, organize, and export structured data into Excel, CSV, and JSON."
  },
  {
    q: "How do I know if my task can be automated?",
    a: "Tell me what you currently do manually. I can review the workflow and identify potential automation opportunities."
  }
];