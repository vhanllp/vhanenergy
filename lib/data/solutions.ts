import { getWhatsAppUrl } from "@/lib/whatsapp";

export interface SolutionConfiguration {
  serviceTag: string;
  name: string;
  description: string;
  bestSuitedLead: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  badge: string;
  image?: string;
  imageAlt?: string;
}

export interface TechnicalMatrixRow {
  criteria: string;
  values: [string, string, string];
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  phase: string;
}

export interface SolutionFAQItem {
  question: string;
  answer: string;
}

export interface SolutionItem {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  features: { title: string; desc: string }[];
  caseStudy: {
    client: string;
    result: string;
    desc: string;
    image: string;
  };
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  architecture: {
    eyebrow: string;
    title: string;
    description: string;
    configurations: SolutionConfiguration[];
  };
  technicalMatrix: {
    eyebrow: string;
    title: string;
    description: string;
    columns: [string, string, string];
    rows: TechnicalMatrixRow[];
    note: string;
  };
  approach: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ApproachStep[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: SolutionFAQItem[];
  };
}

export const solutionsData: SolutionItem[] = [
  {
    slug: "clean-energy",
    title: "Clean Energy Solutions",
    subtitle: "High-yield solar systems for modern demands",
    image: "/indian_solar_farm.jpg",
    challenge:
      "Relying purely on the traditional grid leaves properties vulnerable to price volatility and outages, while unoptimized installations fail to deliver maximum ROI.",
    solution:
      "We design, install, and maintain state-of-the-art rooftop and ground-mount solar power systems. From site surveys and panel sizing to handling all TANGEDCO net-metering paperwork, we deliver end-to-end clean energy infrastructure.",
    metrics: [
      { label: "Deployment", value: "Rooftop & Ground Mount" },
      { label: "Capacity", value: "Residential to Industrial" },
      { label: "Support", value: "End-to-End Paperwork" },
    ],
    features: [
      {
        title: "Precision Panel Sizing",
        desc: "Custom-engineered layouts optimized for your specific location's sun exposure and structural load.",
      },
      {
        title: "Seamless Grid Connectivity",
        desc: "Expert handling of all net-metering applications and regulatory approvals for hassle-free activation.",
      },
      {
        title: "Durable Installations",
        desc: "Robust mounting structures engineered to withstand extreme weather and deliver decades of performance.",
      },
    ],
    caseStudy: {
      client: "Regional Agricultural Hub",
      result: "100% Offset of Pumping Costs",
      desc: "By deploying a custom ground-mount solar array for a large-scale farm, we completely offset their heavy irrigation pumping costs and achieved a full ROI in under 4 years.",
      image: "/indian_residential_solar.jpg",
    },
    heroEyebrow: "Solar Solutions",
    heroTitle: "Find the solar solution that fits.",
    heroSubtitle: "Smarter solar systems designed around your property's energy needs.",
    architecture: {
      eyebrow: "System Architecture",
      title: "Different needs. Different solar systems.",
      description:
        "Every roof and facility operates with different grid conditions, daytime occupancy, and backup requirements. Explore the four core configurations to understand how each system works.",
      configurations: [
        {
          serviceTag: "Services We Provide · On-Grid Solar EPC",
          name: "On-Grid Solar",
          description:
            "A solar system connected to the electricity grid, allowing your property to use solar power while remaining connected to utility electricity.",
          bestSuitedLead: "Homes, offices and businesses with a reliable grid connection.",
          bullets: [
            "Net metering exports surplus daytime power to lower your electric bill.",
            "Lowest upfront cost with no battery bank required for maximum ROI.",
            "Seamless grid sync whenever your power demand exceeds sunlight.",
          ],
          ctaLabel: "Request On-Grid Solar Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in On-Grid Solar (Clean Energy Solutions). Please share an assessment."),
          badge: "Turnkey EPC & Discom Net-Metering",
          image: "/images/diagrams/on-grid-diagram.png",
          imageAlt: "On-grid solar system diagram",
        },
        {
          serviceTag: "Services We Provide · Off-Grid Solar EPC",
          name: "Off-Grid Solar",
          description:
            "A system designed to operate independently of the electricity grid, typically using batteries to store energy for use when solar generation is unavailable.",
          bestSuitedLead: "Remote locations or applications without reliable grid access.",
          bullets: [
            "Complete independence from utility power lines with zero monthly bills.",
            "Dedicated lithium battery bank sized for round-the-clock power.",
            "Generator integration option for extended monsoon or cloudy periods.",
          ],
          ctaLabel: "Request Off-Grid Solar Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Off-Grid Solar (Clean Energy Solutions). Please share an assessment."),
          badge: "Autonomous Engineering & Battery Sizing",
          image: "/images/diagrams/off-grid-diagram.png",
          imageAlt: "Off-grid standalone solar system diagram",
        },
        {
          serviceTag: "Services We Provide · Hybrid Solar EPC",
          name: "Hybrid Solar",
          description:
            "Combines solar generation, grid connectivity and battery storage, providing flexibility in how energy is generated, stored and used.",
          bestSuitedLead: "Properties looking to combine grid connectivity with battery backup.",
          bullets: [
            "Instant automatic switchover to battery power during grid outages.",
            "Intelligent energy management prioritizing self-consumption and savings.",
            "Full net metering benefits combined with blackout peace of mind.",
          ],
          ctaLabel: "Request Hybrid Solar Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Hybrid Solar (Clean Energy Solutions). Please share an assessment."),
          badge: "Grid-Sync & Sub-10ms Outage Backup",
          image: "/images/diagrams/hybrid-diagram.png",
          imageAlt: "Hybrid solar and battery backup system diagram",
        },
        {
          serviceTag: "Services We Provide · Battery Storage & Retrofits",
          name: "Solar + Battery Storage",
          description:
            "Store solar energy for later use with battery storage solutions, depending on the system configuration.",
          bestSuitedLead:
            "Properties looking to use stored solar energy beyond generation hours or support backup requirements.",
          bullets: [
            "Stores daytime generation to power evening lighting and air conditioning.",
            "Modular battery capacity designed to expand as your energy demands grow.",
            "Compatible with both new installations and retrofits on existing solar.",
          ],
          ctaLabel: "Request Battery Storage Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Solar + Battery Storage (Clean Energy Solutions). Please share an assessment."),
          badge: "New Installations & Retrofit Upgrades",
          image: "/images/diagrams/storage-diagram.png",
          imageAlt: "Solar plus modular battery storage diagram",
        },
      ],
    },
    technicalMatrix: {
      eyebrow: "Technical Matrix",
      title: "Which one fits your needs?",
      description:
        "A practical, side-by-side comparison across connection, battery storage, and resilience.",
      columns: ["On-Grid Solar", "Off-Grid Solar", "Hybrid Solar"],
      rows: [
        {
          criteria: "Grid Connection",
          values: [
            "Connected & Required",
            "None (Disconnected)",
            "Connected (Smart Switched)",
          ],
        },
        {
          criteria: "Battery Storage",
          values: [
            "Not required (Optional upgrade)",
            "Essential for 24/7 power",
            "Integrated battery storage",
          ],
        },
        {
          criteria: "Grid Dependence",
          values: [
            "High (Synchronized with grid)",
            "Zero (Fully autonomous)",
            "Flexible (Operates on grid or battery)",
          ],
        },
        {
          criteria: "Backup Capability",
          values: [
            "No backup during power cuts",
            "Continuous autonomous power",
            "Instant backup for critical loads",
          ],
        },
        {
          criteria: "Ideal Use",
          values: [
            "Homes and businesses with steady grid power seeking maximum bill savings.",
            "Remote sites, agricultural facilities, or areas without electrical infrastructure.",
            "Properties with frequent load shedding wanting both savings and resilience.",
          ],
        },
      ],
      note: "Note: Exact backup duration and storage capacity depend on the final engineered battery sizing and household load requirements.",
    },
    approach: {
      eyebrow: "Our Approach",
      title: "Designed around your energy.",
      description:
        "We follow a structured 4-step engineering assessment to ensure your solar installation is precisely sized for your consumption, roof structural integrity, and local utility regulations.",
      steps: [
        {
          step: "01",
          title: "Energy Requirements",
          description:
            "Review past utility bills to establish your baseline and peak daytime consumption.",
          phase: "Phase 1 · Consumption Profile",
        },
        {
          step: "02",
          title: "Site Suitability",
          description:
            "Survey roof orientation, structural integrity, and shadow patterns from nearby structures.",
          phase: "Phase 2 · Roof Feasibility",
        },
        {
          step: "03",
          title: "System Selection",
          description:
            "Select the ideal on-grid, hybrid, or off-grid configuration and optimal kilowatt capacity.",
          phase: "Phase 3 · Sizing & Specs",
        },
        {
          step: "04",
          title: "Installation Planning",
          description:
            "Finalize engineering schematics, electrical conduits, and power board net metering permits.",
          phase: "Phase 4 · Turnkey Blueprint",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "A few things to know.",
      description: "Practical answers to help you evaluate solar options for your property.",
      items: [
        {
          question: "What is the difference between on-grid, off-grid and hybrid solar?",
          answer:
            "An on-grid system connects directly to the electricity grid, utilizing net metering to export excess daytime power and lower your bill. An off-grid system functions completely disconnected from the grid, using battery banks for 24/7 power in remote locations. A hybrid system combines both: it stays grid-tied for net metering while maintaining dedicated battery reserves to keep critical appliances powered during utility blackouts.",
        },
        {
          question: "Do I need batteries for my solar system?",
          answer:
            "Not necessarily. If your property has a reliable utility connection and your primary goal is lowering electricity bills, an on-grid system without batteries offers the fastest ROI. Batteries are recommended if you experience frequent power cuts, want evening self-consumption, or operate in an off-grid location.",
        },
        {
          question: "Will solar work during a power outage?",
          answer:
            "Standard on-grid solar systems automatically shut down during a grid outage as a mandatory anti-islanding safety measure. To keep power running during blackouts, you need a hybrid or off-grid system equipped with battery storage.",
        },
        {
          question: "How do I determine the solar capacity I need?",
          answer:
            "We analyze 12 months of your utility bills to determine your average daily kWh usage and peak daytime load, then cross-check this against your usable shadow-free roof area to recommend the optimal kilowatt capacity.",
        },
        {
          question: "Which solar system is best for my property?",
          answer:
            "Homes and commercial buildings with stable grid power typically benefit most from on-grid solar. Sites with frequent load shedding should choose hybrid solar, while remote farms or off-grid facilities require a dedicated off-grid system.",
        },
      ],
    },
  },
  {
    slug: "ev-future",
    title: "The EV Future",
    subtitle: "Scalable charging infrastructure",
    image: "/indian_ev_hub.jpg",
    challenge:
      "As EV adoption accelerates, residential complexes, commercial hubs, and transport fleets face a massive deficit in reliable, high-speed charging infrastructure.",
    solution:
      "We provide highly scalable EV charging solutions, ranging from efficient AC chargers for everyday residential use to ultra-fast DC charging hubs designed for commercial fleets and transit points.",
    metrics: [
      { label: "Hardware", value: "AC 22kW to DC 350kW+" },
      { label: "Target", value: "Residential to Fleets" },
      { label: "Uptime", value: "99.9% Reliability" },
    ],
    features: [
      {
        title: "Scalable Architecture",
        desc: "Future-proof setups that allow for easy addition of chargers as tenant or fleet demand grows.",
      },
      {
        title: "Dynamic Load Balancing",
        desc: "Intelligently distributes available power across active chargers to prevent utility demand penalties.",
      },
      {
        title: "Universal Compatibility",
        desc: "Hardware systems designed to seamlessly interface with all major EV brands and software platforms.",
      },
    ],
    caseStudy: {
      client: "Urban Commercial Plaza",
      result: "New Revenue Stream",
      desc: "Deployed a hybrid AC/DC charging hub that not only attracted high-value EV-driving customers but generated a lucrative secondary revenue stream for the property owners.",
      image: "/indian_ev_fleet.jpg",
    },
    heroEyebrow: "EV Charging Solutions",
    heroTitle: "Find the EV charging setup that fits.",
    heroSubtitle:
      "Scalable AC and DC charging infrastructure engineered around your property's power capacity and vehicle turnover.",
    architecture: {
      eyebrow: "System Architecture",
      title: "Different sites. Different charging architectures.",
      description:
        "Every residential complex, commercial hub, and fleet depot operates with different dwell times, grid sanction limits, and billing needs. Explore the four core configurations to understand how each system works.",
      configurations: [
        {
          serviceTag: "Services We Provide · AC Charging EPC",
          name: "AC Destination Charging",
          description:
            "Level 2 AC charging stations designed for overnight and multi-hour parking across residential communities, workplaces, and hospitality venues.",
          bestSuitedLead:
            "Apartments, offices, and commercial properties with extended parking dwell times.",
          bullets: [
            "Cost-effective 7.4 kW to 22 kW wallbox footprint with minimal transformer upgrades.",
            "OCPP-compliant smart metering for per-user RFID, QR, or app-based billing.",
            "Automated load sharing across bays to stay safely within sanctioned building load.",
          ],
          ctaLabel: "Request AC Charging Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in AC Destination Charging (The EV Future). Please share details."),
          badge: "7.4 kW – 22 kW Smart Wallboxes",
          image: "/images/diagrams/ev-ac-destination-diagram.jpg",
          imageAlt: "AC destination EV charging system diagram",
        },
        {
          serviceTag: "Services We Provide · DC Fast Charging EPC",
          name: "DC Fast Charging Hubs",
          description:
            "High-power DC fast chargers engineered to replenish passenger and commercial EVs rapidly at transit corridors, retail plazas, and public hubs.",
          bestSuitedLead:
            "Highways, retail malls, and commercial transit points requiring rapid vehicle turnaround.",
          bullets: [
            "Delivers 20% to 80% charge in 20–45 minutes depending on vehicle battery architecture.",
            "Dual-gun CCS2 and GB/T configurations for simultaneous multi-vehicle charging.",
            "Ruggedized IP54/IP65 outdoor enclosures with optional liquid-cooled cables.",
          ],
          ctaLabel: "Request DC Fast Charging Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in DC Fast Charging Hubs (The EV Future). Please share details."),
          badge: "30 kW – 350 kW+ High-Power Hubs",
          image: "/images/diagrams/ev-dc-fast-hub-diagram.jpg",
          imageAlt: "DC fast charging hub system diagram",
        },
        {
          serviceTag: "Services We Provide · Fleet Electrification EPC",
          name: "Commercial Fleet Depots",
          description:
            "Centralized depot charging infrastructure built for logistics vans, e-buses, and last-mile delivery fleets operating on strict dispatch schedules.",
          bestSuitedLead:
            "Logistics yards, last-mile delivery hubs, and corporate transport depots.",
          bullets: [
            "Sequential and overnight smart scheduling aligned with off-peak utility tariffs.",
            "Real-time state-of-charge (SoC) telemetry integrated with fleet dispatch software.",
            "High-uptime redundant power electronics backed by preventive maintenance SLAs.",
          ],
          ctaLabel: "Request Fleet Charging Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Commercial Fleet Depots (The EV Future). Please share details."),
          badge: "Scheduled Dispatch & Load Orchestration",
          image: "/images/diagrams/ev-fleet-depot-diagram.jpg",
          imageAlt: "Commercial EV fleet depot charging system diagram",
        },
        {
          serviceTag: "Services We Provide · Microgrid EV Charging",
          name: "Solar + BESS EV Charging",
          description:
            "Combines rooftop or carport solar generation with battery energy storage to power EV chargers while offsetting peak utility demand charges.",
          bestSuitedLead:
            "Sites with constrained grid capacity or sustainability mandates seeking lower per-kWh costs.",
          bullets: [
            "Buffers peak DC fast-charging draws with stored solar energy to avoid demand penalties.",
            "Solar carport canopies provide shaded parking while generating clean power on-site.",
            "Modular battery capacity expands seamlessly as site EV adoption grows.",
          ],
          ctaLabel: "Request Solar-EV Integration",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Solar + BESS EV Charging (The EV Future). Please share details."),
          badge: "Clean Generation & Peak-Shaving Storage",
          image: "/images/diagrams/ev-solar-bess-diagram.jpg",
          imageAlt: "Solar and battery storage EV charging system diagram",
        },
      ],
    },
    technicalMatrix: {
      eyebrow: "Technical Matrix",
      title: "Which charging tier fits your site?",
      description:
        "A practical, side-by-side comparison across power output, dwell time, and electrical infrastructure.",
      columns: ["AC Destination", "DC Fast Hub", "Fleet Depot"],
      rows: [
        {
          criteria: "Power Output",
          values: [
            "7.4 kW – 22 kW (AC)",
            "30 kW – 350 kW+ (DC)",
            "60 kW – 240 kW+ (Scalable)",
          ],
        },
        {
          criteria: "Typical Charge Time",
          values: [
            "4 – 8 hours (Overnight / Workday)",
            "20 – 45 minutes (Rapid top-up)",
            "2 – 6 hours (Scheduled turnaround)",
          ],
        },
        {
          criteria: "Grid & Transformer",
          values: [
            "Uses existing LT / building supply",
            "Dedicated HT transformer often required",
            "Engineered HT/LT with load management",
          ],
        },
        {
          criteria: "Billing & Software",
          values: [
            "OCPP app / RFID resident billing",
            "Public UPI / QR / fleet card billing",
            "Centralized depot & SoC telemetry",
          ],
        },
        {
          criteria: "Ideal Use",
          values: [
            "Apartments, offices, and hotels with long parking dwell times.",
            "Highways, retail plazas, and public fast-charging stations.",
            "E-buses, delivery vans, and commercial logistics yards.",
          ],
        },
      ],
      note: "Note: Final charger count, transformer sizing, and civil ducting depend on your site's sanctioned load and vehicle duty cycle.",
    },
    approach: {
      eyebrow: "Our Approach",
      title: "Engineered around your power capacity.",
      description:
        "We follow a structured 4-step engineering assessment to ensure your charging infrastructure matches your electrical sanction, parking layout, and future fleet growth.",
      steps: [
        {
          step: "01",
          title: "Load & Sanction Audit",
          description:
            "Assess existing transformer capacity, sanctioned demand, and peak building load curves.",
          phase: "Phase 1 · Electrical Baseline",
        },
        {
          step: "02",
          title: "Bay & Civil Feasibility",
          description:
            "Map parking geometry, cable routing, earthing pits, and weather-protected canopy placement.",
          phase: "Phase 2 · Site Engineering",
        },
        {
          step: "03",
          title: "Hardware & OCPP Selection",
          description:
            "Specify optimal AC/DC charger mix, dynamic load balancing, and CMS billing software.",
          phase: "Phase 3 · System Architecture",
        },
        {
          step: "04",
          title: "Turnkey Commissioning",
          description:
            "Execute HT/LT cabling, CEIG approvals, safety testing, and live CMS onboarding.",
          phase: "Phase 4 · Deployment & Go-Live",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "A few things to know.",
      description:
        "Practical answers to help you evaluate EV charging infrastructure for your property.",
      items: [
        {
          question: "What is the difference between AC and DC EV chargers?",
          answer:
            "AC chargers (7.4 kW to 22 kW) rely on the vehicle's onboard converter for slower, cost-effective overnight or workplace charging. DC fast chargers (30 kW to 350 kW+) bypass the onboard converter to feed DC power directly to the battery, enabling 20–45 minute rapid top-ups.",
        },
        {
          question: "Do I need a transformer upgrade to install EV chargers?",
          answer:
            "Not always. AC destination setups with dynamic load balancing can often run on existing building supply. High-capacity DC fast charging hubs or large fleet depots typically require a dedicated HT transformer or battery-buffered microgrid.",
        },
        {
          question: "How does dynamic load balancing prevent demand penalties?",
          answer:
            "Dynamic load balancing monitors total building consumption in real time and automatically distributes only the available spare capacity across active EV chargers, ensuring you never breach your sanctioned utility demand.",
        },
        {
          question: "Can EV chargers be integrated with rooftop solar?",
          answer:
            "Yes. Solar carports and rooftop PV arrays can feed EV chargers directly during the day or charge a paired battery bank for evening sessions, significantly lowering your per-unit charging cost.",
        },
        {
          question: "Which charging configuration is best for my property?",
          answer:
            "Residential apartments and offices benefit most from AC wallboxes with smart billing; retail plazas and highway stops need DC fast chargers; and logistics operators require scheduled fleet depot systems with SoC telemetry.",
        },
      ],
    },
  },
  {
    slug: "digital-sustainability",
    title: "Digital Sustainability",
    subtitle: "Data-driven energy management",
    image: "/indian_energy_audit.jpg",
    challenge:
      "Facilities leak capital through invisible inefficiencies. Without granular data, it is impossible to optimize consumption, meet net-zero targets, or lower peak demand charges.",
    solution:
      "Our Digital Sustainability platforms leverage advanced telemetry and comprehensive energy audits to provide actionable intelligence, helping businesses radically optimize their energy profiles.",
    metrics: [
      { label: "Visibility", value: "Real-time Telemetry" },
      { label: "Strategy", value: "Comprehensive Audits" },
      { label: "Goal", value: "Net-Zero Optimization" },
    ],
    features: [
      {
        title: "Comprehensive Energy Audits",
        desc: "Deep-dive analysis into your facility's consumption patterns to identify immediate cost-saving opportunities.",
      },
      {
        title: "Real-time Telemetry Dashboard",
        desc: "Granular, second-by-second visibility into your power usage, highlighting peaks and inefficiencies.",
      },
      {
        title: "Net-Zero Consulting",
        desc: "Strategic planning and roadmap development to transition your operations toward total carbon neutrality.",
      },
    ],
    caseStudy: {
      client: "Mid-Sized Manufacturing Plant",
      result: "22% OpEx Reduction",
      desc: "Through our rigorous energy audit and telemetry deployment, the client eliminated massive HVAC inefficiencies and optimized machinery schedules, shaving off significant peak demand charges.",
      image: "/indian_smart_grid.jpg",
    },
    heroEyebrow: "Digital Sustainability",
    heroTitle: "Find the energy intelligence that fits.",
    heroSubtitle:
      "Real-time telemetry, ASHRAE-grade audits, and automated optimization designed around your facility's operational profile.",
    architecture: {
      eyebrow: "System Architecture",
      title: "Different facilities. Different intelligence layers.",
      description:
        "Every plant, commercial campus, and multi-site portfolio leaks energy differently. Explore the four core digital sustainability modules to see how visibility translates into measurable savings.",
      configurations: [
        {
          serviceTag: "Services We Provide · ASHRAE & BEE Audits",
          name: "Comprehensive Energy Audits",
          description:
            "On-site instrumentation and forensic analysis of HVAC, lighting, compressed air, and heavy machinery loads to uncover hidden energy waste.",
          bestSuitedLead:
            "Factories, hospitals, and commercial towers experiencing rising utility bills or power quality issues.",
          bullets: [
            "Identifies power factor penalties, harmonic distortion, and idle-load leakage.",
            "Delivers a prioritized CAPEX/OPEX retrofit roadmap with verified payback periods.",
            "Benchmarks facility efficiency against industry Energy Performance Index (EPI) standards.",
          ],
          ctaLabel: "Request Energy Audit Service",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Comprehensive Energy Audits (Digital Sustainability). Please share details."),
          badge: "Baseline Diagnostics & ROI Roadmap",
          image: "/images/diagrams/ds-energy-audit-diagram.jpg",
          imageAlt: "Comprehensive energy audit system diagram",
        },
        {
          serviceTag: "Services We Provide · Sub-Metering & SCADA",
          name: "Real-Time Telemetry & IoT",
          description:
            "Non-invasive smart sub-meters and cloud dashboards providing granular, circuit-level visibility across every floor, feeder, and production line.",
          bestSuitedLead:
            "Multi-tenant buildings and industrial plants needing continuous load monitoring.",
          bullets: [
            "Tracks kWh, kVAh, power factor, and harmonics in real time with instant anomaly alerts.",
            "Automates tenant and department-level sub-billing and cost allocation.",
            "Integrates seamlessly with existing BMS, PLC, and Modbus/BACnet equipment.",
          ],
          ctaLabel: "Request Telemetry Deployment",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Real-Time Telemetry & IoT (Digital Sustainability). Please share details."),
          badge: "Second-by-Second Asset Visibility",
          image: "/images/diagrams/ds-telemetry-iot-diagram.jpg",
          imageAlt: "Real-time telemetry and IoT sub-metering diagram",
        },
        {
          serviceTag: "Services We Provide · Automated Load Control",
          name: "Peak Demand & HVAC Optimization",
          description:
            "AI-assisted load scheduling and chiller/HVAC optimization that eliminates maximum demand (MD) spikes and shifts flexible loads to off-peak hours.",
          bestSuitedLead:
            "High-consumption facilities paying heavy Time-of-Day (ToD) tariffs or MD penalties.",
          bullets: [
            "Predictive demand alerts trigger automated shedding of non-critical loads before peaks.",
            "Optimizes chiller plant staging, VFD speeds, and air-handling schedules.",
            "Typically reduces monthly utility expenditure by 15% to 25% without operational disruption.",
          ],
          ctaLabel: "Request Load Optimization",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Peak Demand & HVAC Optimization (Digital Sustainability). Please share details."),
          badge: "Tariff & Peak-Shaving Intelligence",
          image: "/images/diagrams/ds-peak-hvac-diagram.jpg",
          imageAlt: "Peak demand and HVAC optimization system diagram",
        },
        {
          serviceTag: "Services We Provide · Carbon & ESG Advisory",
          name: "Net-Zero & ESG Reporting",
          description:
            "End-to-end carbon accounting, renewable energy procurement strategy, and automated ESG compliance dashboards for corporate sustainability goals.",
          bestSuitedLead:
            "Enterprises and export-oriented manufacturers preparing for net-zero mandates.",
          bullets: [
            "Automates Scope 1 and Scope 2 emissions tracking from live utility and solar telemetry.",
            "Models decarbonization pathways combining solar, storage, and efficiency retrofits.",
            "Generates audit-ready sustainability reports aligned with GHG Protocol and BRSR.",
          ],
          ctaLabel: "Request Net-Zero Roadmap",
          ctaHref: getWhatsAppUrl("Hi ETS, I'm interested in Net-Zero & ESG Reporting (Digital Sustainability). Please share details."),
          badge: "Audit-Ready Scope 1, 2 & 3 Tracking",
          image: "/images/diagrams/ds-netzero-esg-diagram.jpg",
          imageAlt: "Net-zero and ESG carbon reporting system diagram",
        },
      ],
    },
    technicalMatrix: {
      eyebrow: "Technical Matrix",
      title: "Which intelligence layer fits your facility?",
      description:
        "A practical, side-by-side comparison across instrumentation, automation, and business impact.",
      columns: ["Energy Audit", "Live Telemetry", "Automated Optimization"],
      rows: [
        {
          criteria: "Deployment Type",
          values: [
            "Diagnostic (1–2 weeks on-site)",
            "Continuous IoT sub-metering",
            "Closed-loop BMS & load control",
          ],
        },
        {
          criteria: "Data Granularity",
          values: [
            "Snapshot & 7-day logger profiles",
            "Second-by-second feeder telemetry",
            "Predictive & automated dispatch",
          ],
        },
        {
          criteria: "Primary Output",
          values: [
            "Prioritized retrofit & ROI report",
            "Live dashboards & anomaly alerts",
            "Active peak shaving & kWh savings",
          ],
        },
        {
          criteria: "Integration",
          values: [
            "Zero disruption (clamp-on meters)",
            "Modbus / BACnet / MQTT cloud sync",
            "Direct HVAC, VFD & DG/Solar sync",
          ],
        },
        {
          criteria: "Ideal Use",
          values: [
            "Facilities establishing an energy baseline or diagnosing high bills.",
            "Multi-site portfolios needing live visibility and sub-billing.",
            "Plants and campuses targeting 15–25% OpEx reduction.",
          ],
        },
      ],
      note: "Note: Exact savings potential depends on baseline equipment efficiency, tariff structure, and operating hours.",
    },
    approach: {
      eyebrow: "Our Approach",
      title: "Engineered around your operations.",
      description:
        "We follow a structured 4-step diagnostic and deployment methodology to turn raw electrical data into verified cost and carbon reductions.",
      steps: [
        {
          step: "01",
          title: "Baseline Diagnostics",
          description:
            "Analyze 12 months of utility bills, ToD tariffs, and single-line diagrams (SLDs) to pinpoint cost drivers.",
          phase: "Phase 1 · Utility & SLD Review",
        },
        {
          step: "02",
          title: "Sub-Metering & Audit",
          description:
            "Deploy portable power quality analyzers and smart IoT meters across critical feeders and chillers.",
          phase: "Phase 2 · Instrumentation",
        },
        {
          step: "03",
          title: "Telemetry & Analytics",
          description:
            "Stream live asset data to our cloud platform to expose idle loads, harmonics, and peak spikes.",
          phase: "Phase 3 · Intelligence Layer",
        },
        {
          step: "04",
          title: "Optimization & ESG",
          description:
            "Implement automated load schedules, efficiency retrofits, and ongoing net-zero verification.",
          phase: "Phase 4 · Continuous Savings",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "A few things to know.",
      description:
        "Practical answers to help you evaluate energy management and sustainability solutions.",
      items: [
        {
          question: "How is an energy audit different from real-time telemetry?",
          answer:
            "An energy audit is a focused diagnostic study using portable analyzers to uncover inefficiencies and build an ROI roadmap. Real-time telemetry installs permanent smart sub-meters for continuous 24/7 monitoring, alerts, and automated control.",
        },
        {
          question: "Will installing telemetry sensors disrupt our factory or office operations?",
          answer:
            "No. We primarily use non-invasive split-core CTs and clamp-on analyzers that install safely around existing busbars or cables without shutting down your critical production lines.",
        },
        {
          question: "How much can Digital Sustainability actually reduce our energy bills?",
          answer:
            "Most commercial and industrial facilities achieve a 15% to 25% reduction in energy OpEx by eliminating power factor penalties, curbing idle after-hours loads, optimizing HVAC staging, and shaving peak demand spikes.",
        },
        {
          question: "Can your platform integrate with our existing solar and DG sets?",
          answer:
            "Yes. Our telemetry layer unifies grid utility meters, rooftop solar inverters, battery storage, and diesel generators into a single dashboard for complete energy source visibility.",
        },
        {
          question: "Does this support corporate ESG and net-zero reporting?",
          answer:
            "Yes. Live kWh and renewable generation data automatically converts into Scope 1 and Scope 2 carbon metrics aligned with GHG Protocol and BRSR reporting standards.",
        },
      ],
    },
  },
];
