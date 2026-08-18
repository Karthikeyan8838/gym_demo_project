export interface StorySection {
  id: number;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  statLabel: string;
  statValue: string;
}

export interface BiomechanicalDetail {
  zone: string;
  activation: number; // percentage
  vector: string;
  impact: string;
}

export interface PerformanceProgram {
  id: string;
  name: string;
  tagline: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
  storySections: StorySection[];
  detailsSection: {
    headline: string;
    subheadline: string;
    biomechanics: BiomechanicalDetail[];
  };
  freshnessSection: {
    title: string;
    subtitle: string;
    physicsPoints: {
      title: string;
      value: string;
      desc: string;
    }[];
  };
  buyNowSection: {
    badge: string;
    title: string;
    guaranteeText: string;
    perks: string[];
  };
}

export const APEX_SHOWCASE: PerformanceProgram = {
  id: "apex-deadlift",
  name: "Primo Strength: Apex Series",
  tagline: "Raw Power. Explosive Grip. Zero Limits.",
  price: "₹2,499",
  folderPath: "/images/primo-strength",
  themeColor: "#E63946",
  gradient: "linear-gradient(135deg, #121212 0%, #8B0000 50%, #E63946 100%)",
  description:
    "Forged for absolute dominance on the platform. The Apex Series combines heavy iron resistance, biomechanical muscle engagement, and high-tensile energy transfer for ruthless deadlift performance.",
  features: [
    "High-Tensile Liquid Chalk Vapor Containment",
    "Triple-Layer Biomechanical Core Bracing",
    "Knurling Contact Friction Optimization",
    "Zero-Lat-Slack Kinetic Kinetic Chain System",
  ],
  stats: [
    { label: "Peak Velocity", value: "1.85 m/s", subtext: "Concentric lockout burst" },
    { label: "Grip Friction Index", value: "99.4%", subtext: "Zero bar slippage under load" },
    { label: "Posterior Engagement", value: "+42%", subtext: "Glute-Ham activation shift" },
    { label: "CNS Neural Output", value: "MAX", subtext: "Full motor unit recruitment" },
  ],
  storySections: [
    {
      id: 1,
      badge: "01 / IGNITION",
      title: "THE SILENCE BEFORE THE STORM",
      highlight: "FEEL THE CHALK MIST IN THE AIR",
      description:
        "Every heavy record begins in total stillness. Chalk clouds rise as your hands clamp down on cold knurled steel. Mind linked directly to muscle.",
      statLabel: "CHALK ADHESION",
      statValue: "100% SECURE",
    },
    {
      id: 2,
      badge: "02 / DRIVE",
      title: "EXPLOSIVE FLOOR OFF-TAKE",
      highlight: "QUAD SNAP & POSTERIOR CHAIN RECRUITMENT",
      description:
        "Drive the earth downward. Quads ignite, hamstrings load like heavy steel springs, and the bar bends under sheer force.",
      statLabel: "INITIAL FORCE",
      statValue: "3,400 NEWTONS",
    },
    {
      id: 3,
      badge: "03 / PASSAGE",
      title: "THE KNEE-LEVEL BREAKTHROUGH",
      highlight: "LAT SLACK REMOVED. ZERO ENERGY WASTED.",
      description:
        "Mid-shin to knee velocity spike. The ultimate test of spinal rigidity and lat tension. Steel vibrates under peak tension.",
      statLabel: "NEURAL IMPULSE",
      statValue: "120 FPS KINETICS",
    },
    {
      id: 4,
      badge: "04 / DOMINANCE",
      title: "ABSOLUTE LOCKOUT VICTORIA",
      highlight: "STAND TALL. CLAIM THE PLATFORM.",
      description:
        "Shoulders back, hips slammed through, heels grounded in concrete. Total platform mastery achieved.",
      statLabel: "SYSTEM OUTPUT",
      statValue: "PEAK APEX LOAD",
    },
  ],
  detailsSection: {
    headline: "BIOMECHANICAL SUPREMACY",
    subheadline: "Real-time neuromuscular activation profiles during maximum effort deadlift execution.",
    biomechanics: [
      {
        zone: "Gluteus Maximus & Medius",
        activation: 98,
        vector: "Posterior Hinge Vector",
        impact: "Maximum hip extension force output at lockout phase",
      },
      {
        zone: "Erector Spinae & Core Unit",
        activation: 95,
        vector: "Axial Rigid Column",
        impact: "Zero shear stress conversion to axial tension stability",
      },
      {
        zone: "Latissimus Dorsi & Upper Back",
        activation: 91,
        vector: "Moment Arm Reduction",
        impact: "Keeps barbell path pinned against center of mass",
      },
      {
        zone: "Hamstrings (Biceps Femoris)",
        activation: 94,
        vector: "Isometric Loaded Tension",
        impact: "Explosive energy storage during initial floor pull",
      },
    ],
  },
  freshnessSection: {
    title: "NEURAL PHYSICS & CHALK KINETICS",
    subtitle: "Built to withstand brutal daily heavy sessions.",
    physicsPoints: [
      {
        title: "FLUID DYNAMICS",
        value: "0.02s",
        desc: "Instantaneous micro-sweat absorption via porous chalk matrix",
      },
      {
        title: "BARBELL PATH ACCURACY",
        value: "99.8%",
        desc: "Vertical displacement track optimization along midfoot line",
      },
      {
        title: "TENSION DECAY",
        value: "0.0%",
        desc: "Sustained isometric muscle stiffness across multi-rep sets",
      },
    ],
  },
  buyNowSection: {
    badge: "VIP ATHLETE ACCESS",
    title: "CLAIM YOUR APEX MEMBERSHIP & GEAR PASS",
    guaranteeText: "Backed by our 30-Day Heavy Lift Performance Guarantee. Complete satisfaction or 100% refund.",
    perks: [
      "Full Access to Primo Strength Elite Training Vault",
      "Official Apex Series Heavy Lift Wrist Wraps & Chalk Bag",
      "1-on-1 Biomechanical Video Form Breakdown Session",
      "Lifetime Platform Pass & VIP Event Entry",
    ],
  },
};
