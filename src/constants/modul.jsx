import tools1 from "@/assets/images/landing/tools/1.webp";
import {
  bagIcon,
  boxIcon,
  featureIcon1,
  featureIcon2,
  featureIcon3,
  featureIcon4,
  featureIcon5,
  featureIcon6,
  globeIcon,
  importIcon,
  locationIcon,
  mailIcon,
  mailSm,
  megaphoneIcon,
  pauseIcon,
  tradeUp,
  usersIcon,
} from "./SVG";
import avatar1 from "@/assets/images/landing/avatar.webp";
import placeholder from "@/assets/images/placeholder.webp";

// landing page start
export const featuresList = [
  {
    id: "1",
    icon: featureIcon1,
    title: "AI Message Personalization",
    text: "Automatically adjusts tone, style, and language based on personality and behavior patterns.",
  },
  {
    id: "2",
    icon: featureIcon2,
    title: "Smart Timing Delivery",
    text: "Sends emails at the exact moment each individual is most likely to open and respond.",
  },
  {
    id: "3",
    icon: featureIcon3,
    title: "Psychographic Segmentation",
    text: "Groups leads into segments based on psychological traits, not just demographics.",
  },
  {
    id: "4",
    icon: featureIcon4,
    title: "Engagement Heatmaps",
    text: "Visualizes where engagement rises, falls, or spikes across your audience behavior.",
  },
  {
    id: "5",
    icon: featureIcon5,
    title: "Adaptive Campaign Sequencing",
    text: "Campaigns re-route, expand, or shorten based on lead engagement and interest signals.",
  },
  {
    id: "6",
    icon: featureIcon6,
    title: "AI Optimization Feed",
    text: "Shows exactly what the AI changed, why it changed it, and the impact of the change.",
  },
];
export const resultsList = [
  {
    id: "1",
    number: "+38%",
    title: "Increase in Open Rates",
    text: "Messages land when individuals are most active, not when a schedule says to send.",
  },
  {
    id: "2",
    number: "3.4×",
    title: "More Replies & Conversations",
    text: "Adaptive tone and timing triggers attention and encourages actual response.",
  },
  {
    id: "3",
    number: "+22%",
    title: "Lift in Lead Conversion Readiness",
    text: "Behavioral learning identifies when leads are warming up and acts on it.",
  },
  {
    id: "4",
    number: "-47%",
    title: "Drop in Unsubscribes & Email Fatigue",
    text: "Audiences feel understood, not spammed reducing emotional resistance.",
  },
];
export const pricingListMonthly = [
  {
    id: "1",
    plan: "Starter",
    price: 39,
    period: "month",
    text: "For individuals & creators beginning with behavioral email automation.",
    button: "Get Started",
    link: "#",
    list: [
      {
        id: "1",
        text: "1 Workspace User",
      },
      {
        id: "2",
        text: "Up to 3 Automated Campaigns",
      },
      {
        id: "3",
        text: "Basic Tag-Based Segmentation",
      },
      {
        id: "4",
        text: "AI-Assisted Message Drafting",
      },
      {
        id: "5",
        text: "Standard Email Performance Reports",
      },
    ],
  },
  {
    id: "2",
    plan: "Growth",
    price: 149,
    period: "month",
    text: "For small teams looking to automate messaging and improve engagement.",
    button: "Get Started",
    link: "#",
    list: [
      {
        id: "1",
        text: "Up to 5 Workspace Users",
      },
      {
        id: "2",
        text: "Unlimited Campaigns",
      },
      {
        id: "3",
        text: "Behavioral + Psychographic Segmentation",
      },
      {
        id: "4",
        text: "AI Tone Matching & Rewriting",
      },
      {
        id: "5",
        text: "Smart Timing Engine + Adaptive Sequencing",
      },
    ],
  },
  {
    id: "3",
    plan: "Scale",
    price: 399,
    period: "month",
    text: "For teams that want AI driven sequencing across multiple audiences.",
    button: "Get Started",
    link: "#",
    list: [
      {
        id: "1",
        text: "Unlimited Users",
      },
      {
        id: "2",
        text: "Full Adaptive Messaging Intelligence Layer",
      },
      {
        id: "3",
        text: "Predictive Campaign Routing",
      },
      {
        id: "4",
        text: "Multi-Audience Parallel Flows",
      },
      {
        id: "5",
        text: "Advanced Cohort + Trend Analytics",
      },
    ],
  },
  {
    id: "4",
    plan: "Enterprise",
    period: "month",
    text: "For organizations and agencies needing customization, and private tuning.",
    button: "Talk to Sales",
    link: "#",
    list: [
      {
        id: "1",
        text: "Unlimited Workspaces & Users",
      },
      {
        id: "2",
        text: "Custom Behavioral Models trained on your own audience data",
      },
      {
        id: "3",
        text: "On-Prem / Dedicated Cloud Hosting Available",
      },
      {
        id: "4",
        text: "SSO / SCIM / Security Policy Controls",
      },
      {
        id: "5",
        text: "Multi-Brand / Multi-Region Campaign Architectures",
      },
    ],
  },
];
export const pricingListAnnual = [
  {
    id: "1",
    plan: "Starter",
    price: 399,
    period: "year",
    text: "For individuals & creators beginning with behavioral email automation.",
    button: "Get Started",
    link: "#",
    list: [
      {
        id: "1",
        text: "1 Workspace User",
      },
      {
        id: "2",
        text: "Up to 3 Automated Campaigns",
      },
      {
        id: "3",
        text: "Basic Tag-Based Segmentation",
      },
      {
        id: "4",
        text: "AI-Assisted Message Drafting",
      },
      {
        id: "5",
        text: "Standard Email Performance Reports",
      },
    ],
  },
  {
    id: "2",
    plan: "Growth",
    price: 1699,
    period: "year",
    text: "For small teams looking to automate messaging and improve engagement.",
    button: "Get Started",
    link: "#",
    list: [
      {
        id: "1",
        text: "Up to 5 Workspace Users",
      },
      {
        id: "2",
        text: "Unlimited Campaigns",
      },
      {
        id: "3",
        text: "Behavioral + Psychographic Segmentation",
      },
      {
        id: "4",
        text: "AI Tone Matching & Rewriting",
      },
      {
        id: "5",
        text: "Smart Timing Engine + Adaptive Sequencing",
      },
    ],
  },
  {
    id: "3",
    plan: "Scale",
    price: 4699,
    period: "year",
    text: "For teams that want AI driven sequencing across multiple audiences.",
    button: "Get Started",
    link: "#",
    list: [
      {
        id: "1",
        text: "Unlimited Users",
      },
      {
        id: "2",
        text: "Full Adaptive Messaging Intelligence Layer",
      },
      {
        id: "3",
        text: "Predictive Campaign Routing",
      },
      {
        id: "4",
        text: "Multi-Audience Parallel Flows",
      },
      {
        id: "5",
        text: "Advanced Cohort + Trend Analytics",
      },
    ],
  },
  {
    id: "4",
    plan: "Enterprise",
    period: "year",
    text: "For organizations and agencies needing customization, and private tuning.",
    button: "Talk to Sales",
    link: "#",
    list: [
      {
        id: "1",
        text: "Unlimited Workspaces & Users",
      },
      {
        id: "2",
        text: "Custom Behavioral Models trained on your own audience data",
      },
      {
        id: "3",
        text: "On-Prem / Dedicated Cloud Hosting Available",
      },
      {
        id: "4",
        text: "SSO / SCIM / Security Policy Controls",
      },
      {
        id: "5",
        text: "Multi-Brand / Multi-Region Campaign Architectures",
      },
    ],
  },
];
export const toolsList = [
  {
    id: "1",
    logo: tools1,
  },
  {
    id: "2",
    logo: tools1,
  },
  {
    id: "3",
    logo: tools1,
  },
  {
    id: "4",
    logo: tools1,
  },
  {
    id: "5",
    logo: tools1,
  },
  {
    id: "6",
    logo: tools1,
  },
  {
    id: "7",
    logo: tools1,
  },
  {
    id: "8",
    logo: tools1,
  },
  {
    id: "9",
    logo: tools1,
  },
  {
    id: "10",
    logo: tools1,
  },
];
// landing page end
// company profile start
export const companyProjectList = [
  {
    id: "1",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "2",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "3",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "4",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "5",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "6",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "7",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "connected",
    projects: 3,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
  {
    id: "8",
    avatar: placeholder,
    name: "Payee wax Inc",
    status: "disconnected",
    projects: 0,
    list: [
      {
        id: "1",
        text: "Financial Services",
      },
    ],
  },
];
export const typeList = [
  {
    id: "1",
    value: "Lorem Ipsum",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const companySizeList = [
  {
    id: "1",
    value: "Lorem Ipsum",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const countryList = [
  {
    id: "1",
    value: "United States",
  },
  {
    id: "2",
    value: "Canada",
  },
  {
    id: "3",
    value: "United Kingdom",
  },
  {
    id: "4",
    value: "Germany",
  },
];
export const cityList = [
  {
    id: "1",
    value: "Los Angeles",
  },
  {
    id: "2",
    value: "New York City",
  },
  {
    id: "3",
    value: "San Francisco",
  },
  {
    id: "4",
    value: "Chicago",
  },
];
export const stateList = [
  {
    id: "1",
    value: "California",
  },
  {
    id: "2",
    value: "New York",
  },
  {
    id: "3",
    value: "Texas",
  },
  {
    id: "4",
    value: "Florida",
  },
];
export const colorList = [
  {
    id: "1",
    name: "Primary",
    code: "#EE5622",
  },
  {
    id: "2",
    name: "Black",
    code: "#201515",
  },
  {
    id: "3",
    name: "Grey",
    code: "#574E4C",
  },
  {
    id: "4",
    name: "Light",
    code: "#A8A1A0",
  },
  {
    id: "5",
    name: "Secondary",
    code: "#13AE54",
  },
];
export const toneList = [
  {
    id: "1",
    value: "Professional",
  },
  {
    id: "2",
    value: "Playful",
  },
  {
    id: "3",
    value: "Bold",
    active: true,
  },
  {
    id: "4",
    value: "Empathetic",
  },
  {
    id: "5",
    value: "Witty",
  },
  {
    id: "6",
    value: "Elegant",
  },
  {
    id: "7",
    value: "Other",
  },
];
export const samplesList = [
  {
    id: "1",
    text: "Last quarter pushed our team harder than expected, but the results proved that staying focused on long-term strategy always pays off. Instead of chasing short-term wins, we doubled down on improving our…",
    words: "214",
  },
  {
    id: "2",
    text: "Last quarter pushed our team harder than expected, but the results proved that staying focused on long-term strategy always pays off. Instead of chasing short-term wins, we doubled down on improving our…",
    words: "214",
  },
];
// company profile end
// project profile start
export const projectList = [
  {
    id: "1",
    title: "Client Acquisition Blueprint",
    name: "BrightWave Digital",
    status: "active",
    lastUpdated: " 2 days ago",
    list: [
      {
        id: "1",
        text: "B2B",
      },
      {
        id: "2",
        text: "Consulting",
      },
      {
        id: "3",
        text: "SaaS",
      },
    ],
  },
  {
    id: "2",
    title: "Client Acquisition Blueprint",
    name: "BrightWave Digital",
    status: "pending",
    lastUpdated: " 2 days ago",
    list: [
      {
        id: "1",
        text: "B2B",
      },
      {
        id: "2",
        text: "Consulting",
      },
      {
        id: "3",
        text: "SaaS",
      },
    ],
  },
  {
    id: "3",
    title: "Client Acquisition Blueprint",
    name: "BrightWave Digital",
    status: "scheduled",
    lastUpdated: " 2 days ago",
    list: [
      {
        id: "1",
        text: "B2B",
      },
      {
        id: "2",
        text: "Consulting",
      },
      {
        id: "3",
        text: "SaaS",
      },
    ],
  },
  {
    id: "4",
    title: "Client Acquisition Blueprint",
    name: "BrightWave Digital",
    status: "error",
    lastUpdated: " 2 days ago",
    list: [
      {
        id: "1",
        text: "B2B",
      },
      {
        id: "2",
        text: "Consulting",
      },
      {
        id: "3",
        text: "SaaS",
      },
    ],
  },
  {
    id: "5",
    title: "Client Acquisition Blueprint",
    name: "BrightWave Digital",
    status: "active",
    lastUpdated: " 2 days ago",
    list: [
      {
        id: "1",
        text: "B2B",
      },
      {
        id: "2",
        text: "Consulting",
      },
      {
        id: "3",
        text: "SaaS",
      },
    ],
  },
  {
    id: "6",
    title: "Client Acquisition Blueprint",
    name: "BrightWave Digital",
    status: "active",
    lastUpdated: " 2 days ago",
    list: [
      {
        id: "1",
        text: "B2B",
      },
      {
        id: "2",
        text: "Consulting",
      },
      {
        id: "3",
        text: "SaaS",
      },
    ],
  },
];
export const companyList = [
  {
    id: "1",
    value: "Company Name",
  },
  {
    id: "2",
    value: "Company Name2",
    logo: avatar1,
  },
  {
    id: "3",
    value: "Company Name3",
    logo: avatar1,
  },
  {
    id: "4",
    value: "Company Name4",
    logo: avatar1,
  },
];
export const audienceType = [
  {
    id: "1",
    value: "Lorem Ipsum",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const demographicsType = [
  {
    id: "1",
    value: "Lorem Ipsum",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const sampleProjectsList = [
  {
    id: "1",
    value: "Create New Project",
  },
  {
    id: "2",
    value: "Sample one Projects",
  },
  {
    id: "3",
    value: "Sample one Projects2",
  },
  {
    id: "4",
    value: "Sample one Projects3",
  },
];
// project profile end
// dash start
export const dashInfoList = [
  {
    id: "1",
    title: "Active Campaigns",
    number: "6",
    text: "Active",
  },
  {
    id: "2",
    title: "Running Automations",
    number: "8",
    text: "Processes",
  },
  {
    id: "3",
    title: "Pending Approvals",
    number: "3",
    text: "Waiting",
  },
  {
    id: "4",
    title: " Response Rate",
    range: "(24h)",
    number: "48.3%",
    icon: tradeUp,
    rate: "+6%",
    status: "positive",
  },
  {
    id: "5",
    title: "Active Alerts",
    number: "2",
    text: "Critical",
    status: "negative",
  },
];
export const dashActionList = [
  {
    id: "1",
    icon: megaphoneIcon,
    text: "Start a New Campaign",
  },
  {
    id: "2",
    icon: importIcon,
    text: "Import New Prospects",
  },
  {
    id: "3",
    icon: pauseIcon,
    text: "Pause All Campaigns",
  },
  {
    id: "4",
    icon: megaphoneIcon,
    text: "Generate Performance Report",
  },
];
export const dashDecisionList = [
  {
    id: "1",
    title: "Approve New Campaign",
    tag: "SaaS Lead Magnet Launch",
    text: "AI Created a 5-email drip campaign for SaaS decision-makers. Projected 27% open rate and 10% conversion.",
    confidence: 92,
  },
  {
    id: "2",
    title: "Approve Campaign Refresh",
    tag: "Fintech Connect #4",
    text: "AI recommends rewriting subject lines for better engagement in the UK region.",
    confidence: 85,
  },
  {
    id: "3",
    title: "New Outreach Flow",
    tag: "Demo Reminder Automation",
    text: "AI designed a personalized follow-up sequence for prospects who booked demos but didn’t attend.",
    confidence: 94,
  },
];
export const dashMeetList = [
  {
    id: "1",
    title: "Emails sent between 9–11 AM on weekdays perform 18% better",
    text: "Adjust your schedule",
    link: "#",
  },
  {
    id: "2",
    title: "Contacts from LinkedIn imports show stronger engagement",
    text: "Create a campaign",
    link: "#",
  },
  {
    id: "3",
    title: "Contacts from LinkedIn imports show stronger engagement",
    text: "Create a campaign",
    link: "#",
  },
];
export const dashTableList = [
  {
    id: "1",
    name: "Welcome Series #1",
    type: "Email",
    rate: "52%",
    status: "active",
  },
  {
    id: "2",
    name: "Linkedin Drip #4",
    type: "Linkedin",
    rate: "46%",
    status: "active",
  },
  {
    id: "3",
    name: "Reconnect Sequence",
    type: "Whatsapp",
    rate: "-",
    status: "scheduled",
  },
  {
    id: "4",
    name: "Fintech Outreach",
    type: "Email",
    rate: "90%",
    status: "paused",
  },
  {
    id: "5",
    name: "Demo Reminder Bot",
    type: "Email",
    rate: "90%",
    status: "active",
  },
];
export const dashAttentionList = [
  {
    id: "1",
    title: "High Bounce Rate",
    tag: "HR SaaS Nurture",
    text: "152 emails bounced in the last 12 hours. List health may be compromised.",
    status: "critical",
  },
  {
    id: "2",
    title: "Delayed Response Automation",
    tag: "Demo Reminder Flow",
    text: "AI detected message delivery delays due to LinkedIn API throttling.",
    status: "medium",
  },
  {
    id: "3",
    title: "Missing Personalization Tokens",
    tag: "Demo Reminder Flow",
    text: "4 outgoing messages in “HR Outreach” lacked {FirstName} field data.",
    status: "low",
  },
  {
    id: "4",
    title: "Content Variation Underperforming",
    tag: "Fintech Connect",
    text: "A/B Variant B is performing 42% worse than Variant A. Optimization recommended.",
    status: "medium",
  },
];
// dash end
// data start
export const dataInfoList = [
  {
    id: "1",
    title: "Total Records",
    number: "2,430",
  },
  {
    id: "2",
    title: "Successful Validations",
    number: "2,426",
  },
  {
    id: "3",
    title: "Cleaned Duplicates",
    number: "37",
  },
  {
    id: "4",
    title: "Missing Fields",
    number: "12",
  },
  {
    id: "5",
    title: "Segments",
    number: "5",
  },
  {
    id: "6",
    title: "Avg Buying Intent (Live)",
    number: "78%",
  },
];
export const historyTableList = [
  {
    id: "1",
    name: "fintech_prospects_oct.json",
    records: "2430",
    status: "completed",
    date: "Oct 12, 2025",
  },
  {
    id: "2",
    name: "demo_leads.json",
    records: "2310",
    status: "completed",
    date: "Oct 12, 2025",
  },
  {
    id: "3",
    name: "old_leads_archive.json",
    records: "1230",
    status: "completed",
    date: "Oct 12, 2025",
  },
  {
    id: "4",
    name: "old_leads_archive.json",
    records: "998",
    status: "completed",
    date: "Oct 12, 2025",
  },
  {
    id: "5",
    name: "old_leads_archive.json",
    records: "3210",
    status: "completed",
    date: "Oct 12, 2025",
  },
];
export const companyInfoList = [
  {
    id: "1",
    icon: globeIcon,
    title: "Website",
    text: "www.alphaconnect.ai",
  },
  {
    id: "2",
    icon: bagIcon,
    title: "Industry",
    text: "Marketing Automation",
  },
  {
    id: "3",
    icon: usersIcon,
    title: "Company Size",
    text: "51 - 200 Employees",
  },
  {
    id: "4",
    icon: locationIcon,
    title: "Location",
    text: "London, United Kingdom",
  },
  {
    id: "5",
    icon: mailIcon,
    title: "Contact",
    text: "contact@alphaconnect.ai",
  },
];
export const productInfoList = [
  {
    id: "1",
    title: "Total Products",
    number: "5",
  },
  {
    id: "2",
    title: "Active in Campaigns",
    number: "3",
  },
  {
    id: "3",
    title: "Avg. Engagement",
    number: "89%",
  },
];
export const productList = [
  {
    id: "1",
    icon: boxIcon,
    title: "Alpha Campaign Engine",
    platform: "SaaS Platform",
    performance: 92,
    range: "$80 - 300 / month",
    status: "active",
  },
  {
    id: "2",
    icon: boxIcon,
    title: "Alpha Campaign Engine",
    platform: "SaaS Platform",
    performance: 92,
    range: "$80 - 300 / month",
    status: "active",
  },
  {
    id: "3",
    icon: boxIcon,
    title: "Alpha Campaign Engine",
    platform: "SaaS Platform",
    performance: 92,
    range: "$80 - 300 / month",
    status: "active",
  },
  {
    id: "4",
    icon: boxIcon,
    title: "Alpha Campaign Engine",
    platform: "SaaS Platform",
    performance: 92,
    range: "$80 - 300 / month",
    status: "active",
  },
  {
    id: "5",
    icon: boxIcon,
    title: "Alpha Campaign Engine",
    platform: "SaaS Platform",
    performance: 92,
    range: "$80 - 300 / month",
    status: "active",
  },
];
export const TraitsList = [
  {
    id: "1",
    title: "Achievement-driven",
    text: "Goal-oriented users who respond to success stories.",
    confidence: 92,
  },
  {
    id: "2",
    title: "Explorers",
    text: "Users motivated by discovery and novelty.",
    confidence: 92,
  },
  {
    id: "3",
    title: "Connectors",
    text: "Emotionally-driven users who value relationships.",
    confidence: 92,
  },
  {
    id: "4",
    title: "Connectors",
    text: "Emotionally-driven users who value relationships.",
    confidence: 92,
  },
];
export const orderHistoryList = [
  {
    id: "1",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "2",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "3",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "4",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "5",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "6",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "7",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "8",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "9",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
  {
    id: "10",
    orderId: "488272",
    date: "Oct 12, 2025",
    amount: "$4,000.50",
    status: "completed",
  },
];
// data end
// campaign start
export const campaignInfoList = [
  {
    id: "1",
    title: "Active Campaigns",
    number: "4",
    text: "Active",
  },
  {
    id: "2",
    title: "Avg. Open Rate",
    number: "61%",
  },
  {
    id: "3",
    title: "Avg. CTR",
    number: "14.3%",
  },
  {
    id: "4",
    title: "Avg. Response Rate",
    range: "(24h)",
    number: "8.9%",
    icon: tradeUp,
    rate: "+6%",
    status: "positive",
  },
  {
    id: "5",
    title: "Automations Running",
    number: "24",
    text: "Triggers active",
  },
];
export const campaignProductList = [
  {
    id: "1",
    value: "Lorem Ipsum1",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const campaignTargetList = [
  {
    id: "1",
    value: "Lorem Ipsum1",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const campaignTimingList = [
  {
    id: "1",
    value: "Daily",
  },
  {
    id: "2",
    value: "Weekly",
  },
  {
    id: "3",
    value: "Monthly",
  },
  {
    id: "4",
    value: "Yearly",
  },
];
export const campaignGoalList = [
  {
    id: "1",
    value: "Lorem Ipsum1",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const engineInfoList = [
  {
    id: "1",
    title: "Optimal Send Time Range",
    number: "9AM – 12PM",
  },
  {
    id: "2",
    title: "Engagement Lift",
    number: "+24%",
  },
  {
    id: "3",
    title: "Campaigns Using Smart Timing",
    number: "18",
  },
  {
    id: "4",
    title: "Active Timezones Detected",
    number: "12",
  },
];
export const campaignList = [
  {
    id: "1",
    title: "Fintech Outreach 2025",
    status: "active",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "2",
    title: "Fintech Outreach 2025",
    status: "active",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "3",
    title: "Fintech Outreach 2025",
    status: "active",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "4",
    title: "Fintech Outreach 2025",
    status: "active",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "5",
    title: "Fintech Outreach 2025",
    status: "paused",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "6",
    title: "Fintech Outreach 2025",
    status: "paused",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "7",
    title: "Fintech Outreach 2025",
    status: "draft",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "8",
    title: "Fintech Outreach 2025",
    status: "completed",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "9",
    title: "Fintech Outreach 2025",
    status: "completed",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
  {
    id: "10",
    title: "Fintech Outreach 2025",
    status: "completed",
    launched: "January 15, 2025",
    action: "pause",
    channelIcon: mailSm,
    channelName: "Email",
    list: [
      {
        id: "1",
        title: "Leads",
        text: "1,020",
      },
      {
        id: "2",
        title: "CTR",
        text: "15.8%",
      },
      {
        id: "3",
        title: "Open Rate",
        text: "63%",
      },
      {
        id: "4",
        title: "Conversions",
        text: "15%",
      },
    ],
  },
];
export const messageList = [
  {
    id: "1",
    title: "Email #1 — Welcome Intro",
    rate: 47,
  },
  {
    id: "2",
    title: "Email #2 — Value Story",
    rate: 47,
  },
  {
    id: "3",
    title: "Email #3 — Case Study",
    rate: 47,
  },
];
export const detailInfo = [
  {
    id: "1",
    title: "Objective",
    text: "Lead Nurturing",
  },
  {
    id: "2",
    title: "Target Audience",
    text: "Explorers Segment",
    explorers: 1271,
  },
  {
    id: "3",
    title: "Status",
    status: "active",
  },
];
export const performanceOverview = [
  {
    id: "1",
    title: "Open Rate",
    text: "48%",
  },
  {
    id: "2",
    title: "Click Rate",
    text: "9.2%",
  },
  {
    id: "3",
    title: "Lead Score Lift",
    text: "+21 pts",
  },
  {
    id: "4",
    title: "Conversions",
    text: "14.8%",
  },
];
// campaign end
// performance start
export const performanceInfoList = [
  {
    id: "1",
    title: "Active Campaigns",
    number: "4",
    text: "Active",
  },
  {
    id: "2",
    title: "Total Engagements",
    number: "54,651",
  },
  {
    id: "3",
    title: "Avg. Open Rate",
    number: "63%",
  },
  {
    id: "4",
    title: "Avg. Click Rate",
    number: "14.9%",
  },
  {
    id: "5",
    title: "Conversion Rate",
    number: "20.5%",
  },
];
export const performanceTimeList = [
  {
    id: "1",
    value: "Last 7 days",
    range: "7d",
  },
  {
    id: "2",
    value: "Last 30 days",
    range: "30d",
  },
  {
    id: "3",
    value: "Last 90 days",
    range: "90d",
  },
];
export const feedList = [
  {
    id: "1",
    title: "Adjusted Subject Line for Fintech Outreach 2025",
    text: (
      <>
        Updated to a high-performing variant, open rate increased by <b>+22%</b>
        within 6 hours.
      </>
    ),
  },
  {
    id: "2",
    title: "Optimized Send Window for EMEA Segment",
    text: (
      <>
        Shifted from <b>8AM–11AM</b> → <b>9AM–12PM</b>, resulting in <b>+17%</b>{" "}
        higher engagement.
      </>
    ),
  },
  {
    id: "3",
    title: "Recommended Delay Reduction in Demo Flow",
    text: (
      <>
        Suggested reducing follow-up gap from <b>72h</b> → <b>48h</b> to
        maintain momentum.
      </>
    ),
  },
  {
    id: "4",
    title: "Boosted Conversion Targeting in Founder Fast Track",
    text: (
      <>
        Re-ranked leads based on behavior patterns, increasing conversion by{" "}
        <b>+11%.</b>
      </>
    ),
  },
];
export const predictList = [
  {
    id: "1",
    title: "Fintech Outreach 2025",
    current: 15,
    predicted: 17,
    status: "positive",
    icon: tradeUp,
    rate: "+10%",
  },
  {
    id: "2",
    title: "Fintech Outreach 2025",
    current: 15,
    predicted: 17,
    status: "positive",
    icon: tradeUp,
    rate: "+10%",
  },
  {
    id: "3",
    title: "Fintech Outreach 2025",
    current: 15,
    predicted: 17,
    status: "positive",
    icon: tradeUp,
    rate: "+10%",
  },
  {
    id: "4",
    title: "Fintech Outreach 2025",
    current: 15,
    predicted: 17,
    status: "positive",
    icon: tradeUp,
    rate: "+10%",
  },
];
export const performanceSummary = [
  {
    id: "1",
    title: "Total Engagements",
    number: "8,920",
  },
  {
    id: "2",
    title: "Avg. Open Rate",
    number: "63%",
  },
  {
    id: "3",
    title: "Avg. Click Rate",
    number: "15%",
  },
  {
    id: "4",
    title: "Conversions",
    number: "980",
  },
];
export const performanceReport = [
  {
    id: "1",
    title: "Top Campaign",
    result: "Fintech Outreach 2025",
    ctr: "15.8%",
  },
  {
    id: "2",
    title: "Underperformer",
    result: "SaaS Demo Flow",
    ctr: "-2.4%",
    ctrStatus: "negative",
  },
  {
    id: "3",
    title: "Overall Engagement",
    result: "+11%",
    resultStatus: "positive",
  },
];
export const growthInfoList = [
  {
    id: "1",
    title: "Total Emails Sent",
    number: "184,000",
    rate: "+7%",
    status: "positive",
    icon: tradeUp,
    period: "last month",
  },
  {
    id: "2",
    title: "Avg. CTR",
    number: "12.8%",
    rate: "+18%",
    status: "positive",
    icon: tradeUp,
    period: "last month",
  },
  {
    id: "3",
    title: "Conversion Rate",
    number: "9.2%",
    rate: "+19.6%",
    status: "positive",
    icon: tradeUp,
    period: "last month",
  },
  {
    id: "4",
    title: "AI Adjustments Made",
    number: "82",
    rate: "+16%",
    status: "positive",
    icon: tradeUp,
    period: "last month",
  },
];
export const engageChartList = [
  {
    id: "1",
    title: "Decision Makers – Fintech",
    open: "75%",
    conversion: "25%",
  },
  {
    id: "2",
    title: "HR Directors – SaaS",
    open: "44%",
    conversion: "29%",
    empty: "27%",
  },
  {
    id: "3",
    title: "Dormant Leads",
    open: "58%",
    conversion: "30%",
    empty: "12%",
  },
  {
    id: "4",
    title: "Demo-Ready Prospects",
    open: "52%",
    conversion: "27%",
    empty: "21%",
  },
  {
    id: "5",
    title: "Early-Stage Founders",
    open: "43%",
    conversion: "40%",
    empty: "17%",
  },
];
export const engageChartData = {
  "7d": [
    {
      id: "1",
      title: "Decision Makers – Fintech",
      open: "62%",
      conversion: "18%",
      empty: "20%",
    },
    {
      id: "2",
      title: "HR Directors – SaaS",
      open: "39%",
      conversion: "21%",
      empty: "40%",
    },
    {
      id: "3",
      title: "Dormant Leads",
      open: "46%",
      conversion: "19%",
      empty: "35%",
    },
    {
      id: "4",
      title: "Demo-Ready Prospects",
      open: "48%",
      conversion: "22%",
      empty: "30%",
    },
    {
      id: "5",
      title: "Early-Stage Founders",
      open: "37%",
      conversion: "31%",
      empty: "32%",
    },
  ],
  "30d": [
    {
      id: "1",
      title: "Decision Makers – Fintech",
      open: "75%",
      conversion: "25%",
    },
    {
      id: "2",
      title: "HR Directors – SaaS",
      open: "44%",
      conversion: "29%",
      empty: "27%",
    },
    {
      id: "3",
      title: "Dormant Leads",
      open: "58%",
      conversion: "30%",
      empty: "12%",
    },
    {
      id: "4",
      title: "Demo-Ready Prospects",
      open: "52%",
      conversion: "27%",
      empty: "21%",
    },
    {
      id: "5",
      title: "Early-Stage Founders",
      open: "43%",
      conversion: "40%",
      empty: "17%",
    },
  ],
  "90d": [
    {
      id: "1",
      title: "Decision Makers – Fintech",
      open: "78%",
      conversion: "28%",
    },
    {
      id: "2",
      title: "HR Directors – SaaS",
      open: "49%",
      conversion: "33%",
      empty: "18%",
    },
    {
      id: "3",
      title: "Dormant Leads",
      open: "61%",
      conversion: "34%",
      empty: "5%",
    },
    {
      id: "4",
      title: "Demo-Ready Prospects",
      open: "55%",
      conversion: "31%",
      empty: "14%",
    },
    {
      id: "5",
      title: "Early-Stage Founders",
      open: "47%",
      conversion: "42%",
      empty: "11%",
    },
  ],
};
// performance end
// profile settings start
export const timeZoneList = [
  {
    id: "1",
    value: "Auto-Detected",
  },
  {
    id: "2",
    value: "Pacific Time (US & Canada)",
  },
  {
    id: "3",
    value: "Mountain Time (US & Canada)",
  },
  {
    id: "4",
    value: "Central Time (US & Canada)",
  },
  {
    id: "5",
    value: "Eastern Time (US & Canada)",
  },
  {
    id: "6",
    value: "Greenwich Mean Time (GMT)",
  },
];
export const usageSummaryList = [
  {
    id: "1",
    title: "Emails sent this month",
    number: "12,400 / 30,000",
  },
  {
    id: "2",
    title: "Contacts synced",
    number: "1,820 / 3,000",
  },
  {
    id: "3",
    title: "Active campaigns",
    number: "6 / 10",
  },
];
// profile settings end
export const notificationsList = [
  {
    id: 1,
    text: "Your campaign “Summer Leads” is now live",
    time: "2 min ago",
  },
  {
    id: 2,
    text: "Payment successful for Growth plan",
    time: "1 hour ago",
  },
  {
    id: 3,
    text: "New AI optimization applied to your campaign",
    time: "Yesterday",
  },
];