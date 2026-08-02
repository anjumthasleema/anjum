// ─────────────────────────────────────────────
//  All portfolio data — sourced exclusively from
//  Attar Anjum Thasleema's uploaded resume PDF
// ─────────────────────────────────────────────

export const personal = {
  name: "Attar Anjum Thasleema",
  firstName: "Anjum",
  title: "SAP OTC Functional Consultant",
  subtitle: "SAP S/4HANA SD & SAP C4C",
  location: "Pune, India",
  phone: "+91 8125697698",
  email: "anjumthasleema88@gmail.com",
  linkedin: "https://www.linkedin.com/in/anjumthasleema",
  photo: "/anjum3.png",
  resume: "/resume.pdf",
  summary:
    "SAP Order-to-Cash (OTC) Functional Consultant with 1+ year of hands-on experience in SAP S/4HANA SD and SAP C4C (Sales & Service), supporting global business operations across Europe, New Zealand, and Australia. Skilled in end-to-end order processing, functional testing, defect resolution, and cross-system configuration validation. SAP SD certified, with working knowledge of automation testing in SAP S/4HANA. Seeking a full-time SAP OTC Functional Consultant role to drive process accuracy and system reliability.",
} as const;

export const experience = [
  {
    id: "pitney-bowes",
    role: "SAP OTC Functional Consultant (Intern)",
    company: "Pitney Bowes India Pvt. Ltd.",
    type: "Internship",
    startDate: "Aug 2025",
    endDate: "Present",
    location: "Pune, India",
    technologies: ["SAP S/4HANA SD", "SAP C4C"],
    responsibilities: [
      "Executed end-to-end SAP Order-to-Cash processes — sales order creation, delivery, post goods issue, and billing — in SAP S/4HANA SD across Europe, New Zealand, and Australia regions.",
      "Processed third-party sales transactions and debit/credit memos, managing solution order flow through complete lifecycle closure.",
      "Configured SAP C4C Sales and Service modules for lease, rental, and purchase-rental quote scenarios, integrating pricing with SAP S/4HANA.",
      "Resolved OTC and SAP C4C service tickets, ensuring timely closure of customer requests and supporting smooth business operations.",
      "Identified 20+ defects through structured test-scenario design on the Commission Simplification project, improving defect traceability for the development team.",
      "Diagnosed and resolved configuration mismatches between SAP S/4HANA development and production environments, preventing downstream billing and commission errors.",
    ],
  },
] as const;

export const projects = [
  {
    id: "commission-simplification",
    title: "Commission Simplification Project",
    technologies: ["SAP C4C", "SAP S/4HANA SD"],
    objective:
      "Validate commission calculation logic across SAP C4C and S/4HANA prior to production go-live.",
    responsibilities:
      "Designed and executed structured test scenarios covering sales-to-commission workflows; documented defects with detailed root-cause analysis.",
    businessValue:
      "Prevented incorrect commission calculations and downstream billing errors by resolving cross-system configuration mismatches between development and production.",
    keyAccomplishment:
      "Identified 20+ defects, improving fix turnaround and traceability for the development team.",
    icon: "chart",
    color: "blue",
  },
  {
    id: "france-project-testing",
    title: "France Project — Testing",
    technologies: ["SAP S/4HANA SD"],
    objective:
      "Ensure system stability and data integrity for special-character handling in sales orders following a SAP S/4HANA upgrade.",
    responsibilities:
      "Executed structured regression testing across multiple sales order scenarios; validated pricing recalculation and accounting postings for service items.",
    businessValue:
      "Confirmed upgrade readiness and prevented pricing and accounting discrepancies for a France-based rollout.",
    keyAccomplishment:
      "Delivered validated test results supporting successful post-upgrade sign-off.",
    icon: "globe",
    color: "purple",
  },
  {
    id: "sap-c4c-services",
    title: "SAP C4C Services",
    technologies: ["SAP C4C", "SAP S/4HANA"],
    objective:
      "Maintain consistent service ticket resolution and quote processing for lease, rental, and purchase-rental scenarios in SAP C4C.",
    responsibilities:
      "Managed and resolved day-to-day service tickets, performed configuration updates, and ensured timely resolution within SAP C4C.",
    businessValue:
      "Improved ticket turnaround consistency and supported smooth quote-to-service handoff for client accounts.",
    keyAccomplishment:
      "Streamlined configuration across lease, rental, and purchase-rental quote scenarios with pricing integration to SAP S/4HANA.",
    icon: "settings",
    color: "cyan",
  },
] as const;

export const skills = {
  sapModules: {
    label: "SAP Modules",
    icon: "layers",
    items: ["SAP S/4HANA SD", "SAP C4C (Sales & Service)"],
  },
  functional: {
    label: "Functional Skills",
    icon: "workflow",
    items: [
      "Sales Order Creation",
      "Delivery Processing",
      "Post Goods Issue",
      "Billing",
      "Third-Party Sales",
      "Debit / Credit Memo Processing",
      "Solution Order Flow Management",
    ],
  },
  business: {
    label: "Business Processes",
    icon: "briefcase",
    items: [
      "Order-to-Cash (OTC) Cycle",
      "C4C–S/4HANA Pricing Configuration & Integration",
      "Service Order Management",
    ],
  },
  testing: {
    label: "Testing & QA",
    icon: "flask",
    items: [
      "Functional Testing",
      "Defect Identification & Root-Cause Analysis",
      "Regression Testing",
      "Automation Testing (SAP S/4HANA — Basic)",
      "Cross-System Configuration Validation",
    ],
  },
  tools: {
    label: "Tools",
    icon: "tool",
    items: ["SAP S/4HANA", "SAP C4C"],
  },
  soft: {
    label: "Soft Skills",
    icon: "users",
    items: [
      "Cross-Functional Collaboration",
      "Analytical Problem-Solving",
      "Root-Cause Documentation",
    ],
  },
} as const;

export const certifications = [
  {
    id: "cert-1",
    title: "Getting Started With SAP S/4HANA Cloud Public Edition",
    issuer: "SAP",
    category: "SAP S/4HANA Cloud",
  },
  {
    id: "cert-2",
    title: "Sales Within SAP S/4HANA Cloud Public Edition",
    issuer: "SAP",
    category: "SAP S/4HANA Cloud",
  },
  {
    id: "cert-3",
    title: "Output Management within SAP S/4HANA Cloud Public Edition",
    issuer: "SAP",
    category: "SAP S/4HANA Cloud",
  },
  {
    id: "cert-4",
    title: "Test Automation Tool for SAP S/4HANA Cloud Public Edition",
    issuer: "SAP",
    category: "SAP S/4HANA Cloud",
  },
] as const;

export const education = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Tadipatri Engineering College",
    affiliation: "Jawaharlal Nehru Technological University Anantapur (JNTUA)",
    startYear: 2021,
    endYear: 2025,
    percentage: "92%",
    grade: "First Class with Distinction",
  },
] as const;

export const achievements = [
  { label: "Defects Identified", value: 20, suffix: "+", description: "Commission Simplification Project" },
  { label: "Global Regions Supported", value: 3, suffix: "", description: "Europe, New Zealand & Australia" },
  { label: "Years Experience", value: 1, suffix: "+", description: "SAP OTC Functional Consulting" },
  { label: "Key Projects", value: 3, suffix: "", description: "Delivered at Pitney Bowes" },
  { label: "SAP Certifications", value: 4, suffix: "", description: "SAP S/4HANA Cloud PE" },
  { label: "Academic Score", value: 92, suffix: "%", description: "B.Tech — First Class with Distinction" },
] as const;

export const services = [
  {
    id: "otc",
    title: "SAP Order-to-Cash (OTC)",
    description:
      "End-to-end OTC cycle management — from sales order creation through delivery, billing, and closure across multiple global regions.",
    icon: "arrow-right-circle",
  },
  {
    id: "sd",
    title: "SAP S/4HANA SD",
    description:
      "Sales & Distribution configuration, third-party sales processing, debit/credit memo handling, and solution order flow management.",
    icon: "package",
  },
  {
    id: "c4c",
    title: "SAP C4C (Sales & Service)",
    description:
      "SAP C4C module configuration for lease, rental, and purchase-rental quote scenarios with S/4HANA pricing integration.",
    icon: "cloud",
  },
  {
    id: "testing",
    title: "Functional Testing & QA",
    description:
      "Structured test-scenario design, defect identification, root-cause analysis, regression testing, and cross-system configuration validation.",
    icon: "check-circle",
  },
  {
    id: "bpa",
    title: "Business Process Analysis",
    description:
      "Cross-system configuration validation between development and production, preventing downstream billing and commission errors.",
    icon: "bar-chart",
  },
] as const;

export const whyHireMe = [
  {
    id: "certified",
    title: "SAP Certified Expert",
    description:
      "Holds 4 SAP S/4HANA Cloud Public Edition certifications covering sales, output management, and test automation.",
    icon: "award",
  },
  {
    id: "global",
    title: "Global Business Exposure",
    description:
      "Supported live SAP operations across Europe, New Zealand, and Australia — proven ability to work in multi-regional enterprise environments.",
    icon: "globe",
  },
  {
    id: "detail",
    title: "Detail-Oriented & Precise",
    description:
      "Identified 20+ production defects through structured testing — preventing billing errors and commission miscalculations before go-live.",
    icon: "search",
  },
  {
    id: "crossfunctional",
    title: "Cross-Functional Collaborator",
    description:
      "Works effectively with development, QA, and business teams — bridging the gap between technical configurations and business outcomes.",
    icon: "users",
  },
] as const;
