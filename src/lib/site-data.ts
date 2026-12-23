// Centralized AIMS Group website content.
// Source: AIMS Group – Website Content document (master prompt).
// Rule: only facts explicitly in the doc — placeholders ("Details coming soon") used
// for anything the document flags as pending official confirmation.

export type BrandKey =
  | "lt-construction-equipment"
  | "komatsu-equipment"
  | "propel-industries"
  | "exxonmobil-lubricants"
  | "ascenso-tyres"
  | "propel-ev";

export interface BrandBlock {
  heading: string;
  body: string;
}

export interface Brand {
  key: BrandKey;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /** Blocks rendered under the brand page in order. */
  blocks: BrandBlock[];
  /** Accent: copper (default) or teal (PROPEL EV only). */
  accent: "copper" | "teal";
  /** Short SEO description for meta. */
  metaDescription: string;
}

export const BRANDS: Brand[] = [
  {
    key: "lt-construction-equipment",
    name: "L&T Construction Equipment",
    shortName: "L&T",
    tagline: "Complete lifecycle support for L&T construction equipment",
    description:
      "We provide comprehensive solutions for L&T Construction Equipment, supporting customers through the complete equipment lifecycle.",
    blocks: [
      {
        heading: "Sales",
        body: "Our sales team helps customers identify suitable L&T construction equipment based on their operational requirements, project needs, application, and business objectives. We focus on providing the right equipment solution along with professional guidance throughout the purchase process.",
      },
      {
        heading: "Service",
        body: "Reliable equipment performance depends on timely and professional service. Our service support is focused on helping customers maintain their machinery, minimize downtime, and achieve dependable operational performance. Our service team works to understand equipment requirements and provide responsive support for maintenance and service needs.",
      },
      {
        heading: "Spare Parts",
        body: "Genuine and appropriate spare parts play an important role in maintaining equipment performance and reliability. We support customers with spare-parts requirements for L&T construction equipment, helping them maintain their machinery and reduce unnecessary downtime.",
      },
    ],
    accent: "copper",
    metaDescription:
      "AIMS Group is your authorized partner for L&T Construction Equipment in Gujarat — covering sales, service, and genuine spare parts across the equipment lifecycle.",
  },
  {
    key: "komatsu-equipment",
    name: "Komatsu Equipment",
    shortName: "Komatsu",
    tagline: "Globally recognized heavy equipment, locally supported",
    description:
      "Komatsu is recognized globally for its construction and heavy equipment solutions. We support customers with Komatsu equipment solutions along with service and spare-parts support.",
    blocks: [
      {
        heading: "Sales",
        body: "Our team assists customers in selecting Komatsu equipment suited to their application and operational requirements. We focus on understanding the customer's business before recommending an equipment solution.",
      },
      {
        heading: "Service",
        body: "Regular maintenance and professional service are essential for maximizing equipment availability and performance. Our service support helps customers address maintenance requirements and keep their Komatsu equipment operating efficiently.",
      },
      {
        heading: "Spare Parts",
        body: "We provide support for Komatsu spare-parts requirements, helping customers maintain their equipment with suitable replacement parts and dependable support.",
      },
    ],
    accent: "copper",
    metaDescription:
      "Sales, service, and spare-parts support for Komatsu construction equipment in Gujarat through AIMS Group — your local authorized partner.",
  },
  {
    key: "propel-industries",
    name: "Propel Industries",
    shortName: "Propel",
    tagline: "Crushing and screening solutions, end to end",
    description:
      "Propel Industries offers solutions for the crushing and screening industry and related applications. At AIMS Group, we support Propel customers through equipment sales, service, and spare-parts assistance.",
    blocks: [
      {
        heading: "Sales",
        body: "Our team helps customers understand their equipment requirements and identify suitable Propel solutions for their projects and operations. We focus on providing practical solutions based on application, capacity, operational requirements, and customer expectations.",
      },
      {
        heading: "Service",
        body: "Proper service and maintenance are essential for continuous equipment performance. Our service support is focused on helping customers maintain their Propel equipment, address service requirements, and reduce avoidable operational interruptions.",
      },
      {
        heading: "Spare Parts",
        body: "We support customers with spare-parts requirements for Propel equipment, helping maintain equipment reliability and operational continuity.",
      },
    ],
    accent: "copper",
    metaDescription:
      "Propel Industries crushing and screening equipment — sales, service, and spare parts in Gujarat through AIMS Group.",
  },
  {
    key: "exxonmobil-lubricants",
    name: "ExxonMobil Lubricants",
    shortName: "ExxonMobil",
    tagline: "Lubrication engineered for demanding applications",
    description:
      "Lubrication is an essential part of equipment maintenance and performance. Through our association with ExxonMobil Lubricants Pvt. Ltd., we provide lubrication solutions designed to support the demanding requirements of equipment, machinery, automotive, industrial, and other applications.",
    blocks: [
      {
        heading: "Sales",
        body: "Our team helps customers identify appropriate lubricant solutions according to their equipment and application requirements. We aim to provide dependable lubrication products backed by professional product guidance and customer support.",
      },
      {
        heading: "Service & Support",
        body: "Choosing the right lubricant is only one part of effective equipment maintenance. Our team supports customers with product guidance and application-related assistance, helping them understand lubrication requirements and select suitable solutions for their equipment.",
      },
    ],
    accent: "copper",
    metaDescription:
      "ExxonMobil lubricants in Gujarat — sales and application support for equipment, automotive, and industrial use through AIMS Group.",
  },
  {
    key: "ascenso-tyres",
    name: "ASCENSO Tyres",
    shortName: "ASCENSO",
    tagline: "Tyres built for demanding operating environments",
    description:
      "Tyres play an important role in equipment productivity, safety, mobility, and operating efficiency. Through ASCENSO Tyres, we support customers with tyre solutions for demanding operating environments.",
    blocks: [
      {
        heading: "Sales",
        body: "We help customers identify suitable ASCENSO tyre solutions according to their equipment, application, operating conditions, and requirements. Our objective is to make tyre selection simpler by understanding the customer's actual operating environment.",
      },
      {
        heading: "Service",
        body: "Our support extends beyond tyre sales. We assist customers with tyre-related requirements and provide service-oriented support to help them get dependable performance from their tyres.",
      },
    ],
    accent: "copper",
    metaDescription:
      "ASCENSO tyre sales and service for construction and heavy equipment in Gujarat — supported by AIMS Group.",
  },
  {
    key: "propel-ev",
    name: "PROPEL EV",
    shortName: "PROPEL EV",
    tagline: "A step toward cleaner, sustainable mobility",
    description:
      "The future of mobility is becoming increasingly electric, and PROPEL EV represents an important step toward cleaner and more sustainable transportation solutions.",
    blocks: [
      {
        heading: "Sales",
        body: "We provide customers with access to PROPEL EV solutions and assist them throughout the product-selection and purchase process. Our team helps customers understand available electric mobility solutions and identify options that align with their requirements.",
      },
    ],
    accent: "teal",
    metaDescription:
      "PROPEL EV electric mobility solutions in Gujarat — sales and product guidance through AIMS Group.",
  },
];

export interface WhyChooseCard {
  title: string;
  body: string;
}

export const WHY_CHOOSE: WhyChooseCard[] = [
  {
    title: "Experience That Understands Your Business",
    body: "Equipment is a major investment. Customers need more than a product — they need a dependable partner who understands their operational requirements. At AIMS Group, we combine product knowledge, service support, spare-parts assistance, and customer-focused solutions to deliver value beyond the initial sale.",
  },
  {
    title: "Complete Support",
    body: "Our relationship with customers does not end when a product is delivered. From sales and product selection to service, spare parts, lubrication, tyres, and ongoing support, we work to provide a comprehensive customer experience.",
  },
  {
    title: "Strong Product Portfolio",
    body: "Our portfolio includes solutions from established brands across construction equipment, crushing and screening equipment, lubricants, tyres, and electric mobility. This enables us to serve customers across multiple applications and industries.",
  },
  {
    title: "Customer-Focused Approach",
    body: "Every customer has different requirements. We take the time to understand the application, operating environment, equipment needs, and business objectives before recommending solutions.",
  },
  {
    title: "Local Presence",
    body: "Our branch network enables us to stay closer to our customers and provide accessible support across key locations in Gujarat.",
  },
];

export interface Value {
  title: string;
  body: string;
}

export const ORG_VALUES: Value[] = [
  {
    title: "Customer First",
    body: "Our customers are at the center of everything we do. We focus on understanding their requirements and delivering solutions that create genuine value.",
  },
  {
    title: "Integrity",
    body: "We believe long-term relationships are built on honesty, transparency, and ethical business practices.",
  },
  {
    title: "Reliability",
    body: "Our customers depend on their equipment and businesses depend on continuous operations. We work to provide dependable products and responsive support.",
  },
  {
    title: "Professionalism",
    body: "We believe every interaction should reflect knowledge, responsibility, respect, and professionalism.",
  },
  {
    title: "Teamwork",
    body: "Strong results come from people working together. We encourage collaboration, communication, and shared responsibility across our organization.",
  },
  {
    title: "Continuous Improvement",
    body: "We believe there is always a better way to serve customers. We continuously work toward improving our processes, knowledge, service, and capabilities.",
  },
];

export interface Director {
  name: string;
  title: string;
}

export const DIRECTORS: Director[] = [
  { name: "Kamal Patel", title: "Director" },
  { name: "Apruv Patel", title: "Director" },
  { name: "Jayesh Patel", title: "Director" },
  { name: "Grathit Patel", title: "Director" },
  { name: "Rohit Patel", title: "Director" },
];

export const MANAGEMENT_TEAM: Director[] = [
  { name: "Yug Trivedi", title: "Finance Head" },
  { name: "Kunal Raval", title: "HR Head" },
];

export interface GroupCompany {
  name: string;
  body: string;
}

export const GROUP_COMPANIES: GroupCompany[] = [
  {
    name: "AIMS Sales and Services Pvt. Ltd.",
    body: "AIMS Sales and Services Pvt. Ltd. focuses on sales and service solutions, supporting customers with equipment, machinery, service requirements, and related business needs. The company works with customers to provide dependable product support and after-sales assistance.",
  },
  {
    name: "AIMS Corporation",
    body: "AIMS Corporation is part of the wider AIMS Group and contributes to the group's business operations and customer-focused solutions. Its role within the group supports the broader objective of providing products, services, and solutions to customers across relevant industries.",
  },
  {
    name: "AEON Infra Solutions",
    body: "AEON Infra Solutions is part of the AIMS Group and contributes to the group's infrastructure and solutions-focused activities. The company is positioned as part of the group's broader commitment to serving infrastructure and industrial requirements.",
  },
];

export interface Branch {
  city: string;
  role?: string;
  address?: string[]; // lines
  status: "confirmed" | "pending";
}

export const BRANCHES: Branch[] = [
  {
    city: "Ahmedabad",
    role: "Head Office",
    address: [
      "A/7, Ratna Business Hub,",
      "Opp. BP Petrol Pump,",
      "Sanathal Changodar Road, Navapura,",
      "Ahmedabad – 382210, Gujarat",
    ],
    status: "confirmed",
  },
  { city: "Vadodara", status: "pending" },
  { city: "Surat", status: "pending" },
  { city: "Chikhali", status: "pending" },
  { city: "Rajkot", status: "pending" },
  { city: "Bhuj", status: "pending" },
];

export interface Stat {
  figure: string;
  label: string;
  body: string;
  pending?: boolean;
}

export const STATS: Stat[] = [
  {
    figure: "6+",
    label: "Years of Experience",
    body: "Years of experience supporting customers with equipment, products, service, and solutions.",
  },
  {
    figure: "100+",
    label: "Employees",
    body: "A growing team of professionals working across business functions and locations.",
  },
  {
    figure: "1,500+",
    label: "Customers",
    body: "A growing customer network built through long-term relationships and service.",
    pending: true,
  },
];

export const SERVICE_BULLETS: string[] = [
  "Equipment service support",
  "Preventive maintenance assistance",
  "Service-related guidance",
  "Spare-parts support",
  "Product-related assistance",
  "Lubrication support",
  "Tyre-related support",
  "Customer-focused after-sales assistance",
];

export const EQUIPMENT_REQUIREMENTS: string[] = [
  "The type of application",
  "Project requirements",
  "Operating environment",
  "Equipment utilization",
  "Capacity requirements",
  "Service expectations",
  "Maintenance requirements",
  "Long-term business objectives",
];

export const INDUSTRIES: string[] = [
  "Construction",
  "Infrastructure",
  "Mining and quarrying",
  "Crushing and screening",
  "Material handling",
  "Heavy equipment operations",
  "Industrial applications",
  "Commercial and fleet operations",
  "Equipment maintenance",
  "Electric mobility",
];

export const FOCUS_AREAS: string[] = [
  "Construction equipment",
  "Heavy equipment",
  "Crushing and screening solutions",
  "Equipment service",
  "Genuine spare parts",
  "Lubricants",
  "Tyres",
  "Electric mobility solutions",
];

export const TAGLINES: string[] = [
  "Powering Businesses with Equipment, Service & Solutions",
  "Your Trusted Partner in Equipment & Industrial Solutions",
  "The Right Equipment. The Right Support. The Right Partnership.",
  "Built on Trust. Driven by Service. Focused on Your Success.",
];

export const QUICK_ENQUIRY_FIELDS = [
  "Name",
  "Email",
  "Mobile Number",
  "Product / Service Requirement",
  "Message",
] as const;

export const HQ_ADDRESS_LINES: string[] = [
  "A/7, Ratna Business Hub,",
  "Opp. BP Petrol Pump,",
  "Sanathal Changodar Road, Navapura,",
  "Ahmedabad – 382210, Gujarat",
];
