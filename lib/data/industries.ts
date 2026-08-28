export const industriesData = [
  {
    slug: "heavy-industry",
    title: "Heavy Industry & Manufacturing",
    subtitle: "Robust power systems designed for high-load operations",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    challenge: "Heavy manufacturing environments demand enormous, consistent power loads. Unplanned outages or voltage sags don't just delay production—they can damage expensive machinery and ruin entire production batches, costing millions.",
    solution: "We design high-capacity, ruggedized energy architectures capable of absorbing massive industrial loads and providing instant failover. By integrating robust solar generation with industrial-grade flow batteries, we decouple your production lines from grid volatility.",
    metrics: [
      { label: "Design Load", value: "Up to 100MW" },
      { label: "Failover Time", value: "< 50 Milliseconds" },
      { label: "Environment", value: "NEMA 4X Rated" }
    ],
    features: [
      { title: "Inductive Load Buffering", desc: "Advanced inverters specifically designed to handle massive inrush currents from heavy motor startups without sagging voltage." },
      { title: "Industrial-Grade Enclosures", desc: "NEMA 4X rated microgrid controllers and battery housings designed to withstand dust, extreme heat, and corrosive environments." },
      { title: "Process-Integrated Islanding", desc: "Failover systems tied directly into SCADA networks to prioritize power to the most critical manufacturing processes during an outage." }
    ],
    caseStudy: {
      client: "Global Steel Foundry",
      result: "$2.4M Annual Savings",
      desc: "By buffering their massive electric arc furnaces with an industrial-scale flow battery, we eliminated peak demand penalties and provided 15 minutes of ride-through power to prevent batch ruin during grid dips.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop"
    }
  },
  {
    slug: "logistics",
    title: "Logistics & Fleet Operations",
    subtitle: "Scalable charging infrastructure for commercial transit",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2000&auto=format&fit=crop",
    challenge: "Converting a logistics fleet to electric vehicles requires charging infrastructure that the local grid often cannot support. Extended charge times threaten delivery SLAs and operational throughput.",
    solution: "ETS engineers hyper-scalable depot charging solutions. We combine megawatt-scale grid connections, local battery energy storage systems (BESS), and intelligent dispatch software to charge fleets rapidly without incurring crippling peak-demand penalties.",
    metrics: [
      { label: "Charge Speed", value: "Up to 350kW DC" },
      { label: "Integration", value: "Depot Management Systems" },
      { label: "Optimization", value: "Smart Queuing" }
    ],
    features: [
      { title: "Overhead Pantograph Charging", desc: "Automated top-down charging systems for heavy-duty logistics trucks, maximizing depot floor space and minimizing cable wear." },
      { title: "Grid-Constrained Buffering", desc: "Utilizing onsite batteries to charge vehicles at 1MW+ speeds even when the local utility connection is capped at 250kW." },
      { title: "Route-Aware Dispatching", desc: "Software that dynamically allocates charging speeds based on the departure time and energy needs of the next scheduled route." }
    ],
    caseStudy: {
      client: "National Courier Network",
      result: "100% Fleet Electrification",
      desc: "Engineered a 10MW microgrid at their primary sorting hub, enabling the simultaneous fast-charging of 50 heavy-duty Class-8 electric trucks without a multi-year utility substation upgrade.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1600&auto=format&fit=crop"
    }
  },
  {
    slug: "commercial-real-estate",
    title: "Commercial Real Estate",
    subtitle: "Modernizing building energy profiles",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
    challenge: "Large-scale commercial properties face increasing pressure to decarbonize, comply with strict ESG regulations, and manage escalating utility costs, all while maintaining tenant comfort.",
    solution: "We transform passive buildings into active energy assets. Our solutions integrate rooftop solar, aesthetic carport charging stations, and centralized HVAC optimization platforms to dramatically lower operating expenses and increase asset valuation.",
    metrics: [
      { label: "Value Add", value: "Premium Tenant Amenities" },
      { label: "Efficiency", value: "Up to 40% Cost Reduction" },
      { label: "Compliance", value: "LEED & ESG Ready" }
    ],
    features: [
      { title: "Architectural Solar Canopies", desc: "Beautifully designed parking canopies that generate clean energy, provide tenant shade, and house integrated EV charging." },
      { title: "Building Management System (BMS) Integration", desc: "Seamless communication with existing HVAC systems to pre-cool buildings using cheap morning energy." },
      { title: "Virtual Power Plant (VPP) Participation", desc: "Monetizing the building's energy flexibility by automatically selling stored power back to the grid during peak pricing events." }
    ],
    caseStudy: {
      client: "Class-A Corporate Campus",
      result: "LEED Platinum Certification",
      desc: "Transformed a 500,000 sq-ft campus into a net-zero energy asset. The deployment of rooftop solar and 120 EV chargers attracted two Fortune 500 anchor tenants within six months of completion.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
    }
  },
  {
    slug: "data-centers",
    title: "Data Centers & Tech",
    subtitle: "Uninterruptible power for mission-critical infrastructure",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop",
    challenge: "Data centers are the most energy-dense facilities on earth. A microsecond of power loss can result in catastrophic data corruption, breached SLAs, and immense financial liability.",
    solution: "We engineer absolute redundancy. Our data center microgrids utilize a tiered architecture of advanced battery storage and clean generation to guarantee 99.999% uptime, completely isolating critical compute infrastructure from grid disturbances.",
    metrics: [
      { label: "Reliability", value: "Tier IV Compliant" },
      { label: "Response", value: "Zero-Millisecond Transfer" },
      { label: "Sustainability", value: "Reduced PUE Metrics" }
    ],
    features: [
      { title: "Lithium-Ion UPS Replacement", desc: "Replacing outdated lead-acid UPS banks with high-density lithium systems that offer 3x the lifecycle and 50% smaller footprints." },
      { title: "Diesel-Free Islanding", desc: "Utilizing massive hydrogen fuel cells and long-duration battery storage to provide 48+ hours of backup power without diesel emissions." },
      { title: "Thermal Energy Storage", desc: "Integrating chilled water storage tanks that run during off-peak hours to provide massively cheaper cooling during the heat of the day." }
    ],
    caseStudy: {
      client: "Hyper-Scale Cloud Provider",
      result: "Zero-Carbon Backup Power",
      desc: "Designed the world's first multi-megawatt microgrid completely devoid of diesel generators, relying entirely on advanced flow batteries and localized solar to achieve Tier-IV redundancy standards.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop"
    }
  }
];
