export const solutionsData = [
  {
    slug: "energy",
    title: "Solar & Renewable Systems",
    subtitle: "High-capacity generation for industrial demands",
    image: "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=2000&auto=format&fit=crop",
    challenge: "Industrial facilities consume massive amounts of power, driving up operational costs and carbon emissions. Traditional grid reliance leaves operations vulnerable to price volatility and outages.",
    solution: "We architect and deploy commercial-scale solar arrays and advanced energy storage systems engineered for maximum yield, leveraging bifacial modules and intelligent tracking to ensure baseline power security.",
    metrics: [
      { label: "Deployment", value: "Rooftop & Ground Mount" },
      { label: "Capacity", value: "1MW - 50MW+" },
      { label: "Storage", value: "Lithium-ion & Flow Batteries" }
    ],
    features: [
      { title: "Bifacial Module Tracking", desc: "Advanced sun-tracking geometry captures up to 30% more yield from albedo radiation." },
      { title: "High-Voltage DC Architecture", desc: "Minimized line losses through 1500V architecture designed specifically for utility-scale industrial loads." },
      { title: "Structural Wind-Load Engineering", desc: "Rooftop and ground mounts engineered to withstand Category 5 hurricane force winds." }
    ],
    caseStudy: {
      client: "Global Logistics Hub",
      result: "4.2 MW Solar Deployment",
      desc: "By covering 2M sq-ft of distribution space with a custom high-yield solar array, we offset 85% of their total energy consumption and generated a full ROI in under 4 years.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c83a7f?q=80&w=1600&auto=format&fit=crop"
    }
  },
  {
    slug: "mobility",
    title: "EV Charging Infrastructure",
    subtitle: "Scalable power for commercial fleets",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2000&auto=format&fit=crop",
    challenge: "Electrifying a commercial fleet introduces immense localized grid strain. Standard charging solutions cannot support the rapid turnaround times required by logistics and transit operators.",
    solution: "We deploy heavy-duty DC fast-charging networks paired with local battery buffering to enable ultra-fast charging without catastrophic peak-demand charges. Engineered for 99.9% uptime.",
    metrics: [
      { label: "Hardware", value: "AC 22kW to DC 350kW+" },
      { label: "Target", value: "Commercial Fleets" },
      { label: "Integration", value: "V2G Ready" }
    ],
    features: [
      { title: "Dynamic Load Balancing", desc: "Intelligently distributes available grid power across active chargers to prevent utility demand penalties." },
      { title: "Liquid-Cooled DC Fast Charging", desc: "Continuous 350kW output without thermal throttling, perfect for heavy-duty transit fleets." },
      { title: "Fleet Telemetry Integration", desc: "Native API hooks into existing depot management systems for automated dispatch scheduling." }
    ],
    caseStudy: {
      client: "Metro Transit Authority",
      result: "400+ DC Fast Chargers",
      desc: "Deployed a centralized charging hub supported by a 5MWh battery buffer, enabling the simultaneous fast-charging of 120 transit buses without grid upgrades.",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1600&auto=format&fit=crop"
    }
  },
  {
    slug: "intelligence",
    title: "Energy Management",
    subtitle: "Data-driven operational optimization",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop",
    challenge: "Without granular visibility into energy consumption, facilities hemorrhage capital through invisible inefficiencies and unoptimized peak loads.",
    solution: "Our digital sustainability platforms utilize advanced telemetry and predictive analytics to automatically balance loads, shave peaks, and provide real-time carbon accounting across your entire enterprise.",
    metrics: [
      { label: "Visibility", value: "Sub-second Telemetry" },
      { label: "Optimization", value: "Automated Peak Shaving" },
      { label: "Reporting", value: "ESG & Carbon Tracking" }
    ],
    features: [
      { title: "Predictive Peak Shaving", desc: "Machine learning algorithms forecast utility peak events and automatically discharge batteries to avoid charges." },
      { title: "Sub-Meter Granularity", desc: "High-frequency CT sensors provide isolated visibility down to the individual production line or chiller." },
      { title: "Automated Carbon Accounting", desc: "Scope 1, 2, and 3 emissions are calculated in real-time for instantaneous ESG reporting compliance." }
    ],
    caseStudy: {
      client: "International Manufacturing Conglomerate",
      result: "22% OpEx Reduction",
      desc: "By rolling out our intelligence platform across 14 global facilities, the client identified and eliminated massive HVAC inefficiencies, shaving millions off their annual utility spend.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop"
    }
  },
  {
    slug: "integration",
    title: "Integrated Energy Systems",
    subtitle: "Unified microgrids for mission-critical operations",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    challenge: "Siloed energy systems—where solar, storage, and diesel generators don't communicate—lead to systemic failure and wasted resources during grid outages.",
    solution: "We engineer fully islandable microgrids. By fusing generation, storage, and intelligent controllers into a singular nervous system, we guarantee uninterruptible power for your most critical assets.",
    metrics: [
      { label: "Resilience", value: "Seamless Islanding" },
      { label: "Architecture", value: "Zero Single-Point Failure" },
      { label: "Uptime", value: "99.999% Guarantee" }
    ],
    features: [
      { title: "Zero-Millisecond Transfer", desc: "Solid-state transfer switches guarantee critical loads never experience a voltage dip during grid failure." },
      { title: "N+1 Redundancy Architecture", desc: "Every critical path is duplicated, ensuring no single hardware failure can compromise facility uptime." },
      { title: "Multi-Source Synchronization", desc: "Simultaneous orchestration of grid, solar, battery, and diesel inputs for optimized economic dispatch." }
    ],
    caseStudy: {
      client: "Tier-IV Hyperscale Data Center",
      result: "100% Uptime During Regional Blackout",
      desc: "When a severe storm knocked out the regional grid for 48 hours, our integrated microgrid seamlessly islanded the facility, maintaining critical cooling and compute operations entirely on solar and battery reserves.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop"
    }
  }
];
