export interface NavItem {
  label: string;
  href: string;
}

export interface DefectCategory {
  id: string;
  name: string;
  summary: string;
  inspectionNote: string;
}

export interface TechnologyPillar {
  index: string;
  title: string;
  description: string;
}

export interface TestingOpportunity {
  name: string;
  location: string;
  statusLabel: string;
  description: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  category: string;
  highlights: string[];
}

export interface RoadmapStage {
  stage: string;
  title: string;
  summary: string;
  isCurrent?: boolean;
}

export interface CollaborationNeed {
  id: string;
  index: string;
  title: string;
  description: string;
  inquiryTopic: string;
}

export const BRAND = {
  name: 'WEAVE KIRAN',
  subtitle: 'Transforming Fabric Inspection Through Artificial Intelligence.',
  coreMessage: 'From Manual Inspection to Intelligent Fabric Quality Control.',
  footerTagline: 'Smarter Inspection. Better Quality. Stronger Textile Manufacturing.',
  footerSub: 'AI-Powered Automated Fabric Defect Detection.',
  copyrightYear: 2026,
  logoMark: '/assets/weavekiran-mark.png',
  logoFull: '/assets/weavekiran-logo.png',
};

export const CONTACT = {
  name: 'Kartik Agarwal',
  role: 'Founder & Product Lead',
  phoneDisplay: '+91 9116901749',
  phoneHref: 'tel:+919116901749',
  whatsappNumber: '919116901749',
  email: 'kartikagarwal4256@gmail.com',
  location: 'Rajasthan, India',
};

export const MEDIA = {
  heroRetrofit: {
    src: '/src/assets/images/hero_retrofit_inspection_1797168329649.jpg',
    alt: 'Industrial fabric inspection machine retrofitted with an overhead camera bar and monitoring display inside a textile mill',
    caption: 'Target Industrial Retrofit Setup — Camera bar and illumination mounted directly onto an angled fabric inspection machine.',
  },
  realPrototype: {
    src: '/assets/aistudio/image_20261024-175440__28672a97.png',
    alt: 'Working Weave Kiran bench prototype with overhead camera, sensor unit, light-blue fabric conveyor, and laptop displaying live stain detection',
    caption: 'Working Weave Kiran Prototype — Integrated camera, sensor hardware, and real-time software identifying a stain on moving fabric.',
  },
  realMillMachines: {
    src: '/assets/aistudio/image_63ba8b2b.png',
    alt: 'Rows of traditional manual fabric inspection machines on a textile mill quality control floor',
    caption: 'Existing Textile Mill Inspection Floor — Conventional manual inspection machines that Weave Kiran is designed to retrofit.',
  },
  manualOperator: {
    src: '/src/assets/images/manual_fabric_inspection_1797168329809.jpg',
    alt: 'Textile quality operator manually inspecting a moving roll of woven cloth on an angled backlit inspection table',
    caption: 'Traditional Manual Inspection — Continuous visual checking by an operator standing at a backlit inspection table.',
  },
  opticalScan: {
    src: '/src/assets/images/optical_fabric_scan_1797168332246.jpg',
    alt: 'Close-up of a machine vision camera module and linear LED light bar positioned above woven fabric passing over steel rollers',
    caption: 'Optical Inspection View — Controlled overhead illumination and industrial vision capture across the moving fabric surface.',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Comparison', href: '#comparison' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Validation', href: '#validation' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Contact', href: '#contact' },
];

export const INDUSTRY_CHALLENGES = [
  {
    index: '01',
    title: 'High Dependency on Human Inspection',
    detail: 'Most textile mills continue to rely almost entirely on manual observation across inspection tables to detect fabric flaws before dispatch.',
  },
  {
    index: '02',
    title: 'Variable Inspection Consistency',
    detail: 'Inspection quality can vary noticeably between operators, shifts, and individual judgment standards on the mill floor.',
  },
  {
    index: '03',
    title: 'Continuous Operator Attention Required',
    detail: 'Sustained visual focus over long rolls of moving fabric places constant cognitive and visual strain on inspection personnel.',
  },
  {
    index: '04',
    title: 'Possibility of Missed Defects',
    detail: 'Small or intermittent weaving, staining, and thread irregularities can pass unnoticed during high-volume manual checking.',
  },
  {
    index: '05',
    title: 'Difficulty Maintaining Uniform Standards',
    detail: 'Applying repeatable grading criteria across multiple machines and shifts remains difficult without digital defect identification.',
  },
  {
    index: '06',
    title: 'Rising Quality-Control Expectations',
    detail: 'Domestic and export textile buyers increasingly demand stricter quality consistency and traceable inspection practices.',
  },
];

export const COMPARISON_POSTER = {
  manualTitle: 'MANUAL INSPECTION',
  manualSubtitle: 'Conventional mill floor workflow',
  manualPoints: [
    'Human-dependent inspection.',
    'Requires continuous operator attention.',
    'Inspection consistency may vary.',
    'Human fatigue can affect inspection quality.',
    'Defect identification depends on operator experience.',
    'Limited scalability without additional manpower.',
  ],
  automatedTitle: 'WEAVE KIRAN – AUTOMATED INSPECTION',
  automatedSubtitle: 'Camera-mounted retrofit on existing inspection machines',
  automatedPoints: [
    'AI-powered automated defect detection.',
    'Consistent machine-assisted inspection.',
    'Reduced dependency on manual observation.',
    'Identification of multiple defect categories.',
    'Digital defect identification and monitoring.',
    'Designed for retrofit integration onto existing textile inspection machines.',
  ],
  bottomBanner: 'From Human-Dependent Inspection to Intelligent Automated Quality Inspection.',
};

export const CORE_CAPABILITIES = [
  'Detects fabric defects using AI-based computer vision.',
  'Identifies different categories of textile defects.',
  'Supports automated fabric quality inspection.',
  'Helps identify defects during fabric inspection.',
  'Provides a foundation for digital quality monitoring.',
  'Designed to support real textile manufacturing environments.',
  'Aims to reduce dependency on purely manual defect identification.',
];

export const DEFECT_CATEGORIES: DefectCategory[] = [
  {
    id: 'stain',
    name: 'Stain',
    summary: 'Surface discoloration or foreign marking across finished or greige fabric.',
    inspectionNote: 'Demonstrated in live camera-and-software bench testing on moving cloth.',
  },
  {
    id: 'hole',
    name: 'Hole',
    summary: 'Punctures, tears, or open structural gaps in the woven fabric surface.',
    inspectionNote: 'Captured through contrast and surface continuity analysis over backlit or lit tables.',
  },
  {
    id: 'thread-error',
    name: 'Thread Error',
    summary: 'Broken, loose, pulled, or misplaced yarns disrupting regular fabric structure.',
    inspectionNote: 'Evaluated visually along the moving web to assist operators during roll checking.',
  },
  {
    id: 'warp-weft',
    name: 'Warp-Weft Defects',
    summary: 'Missing ends, broken picks, or density variations along warp and weft directions.',
    inspectionNote: 'Targeted within core woven textile inspection workflows.',
  },
  {
    id: 'seam-defects',
    name: 'Seam Defects',
    summary: 'Irregularities, misalignment, or damage occurring near fabric joins and seams.',
    inspectionNote: 'Flagged during continuous roll progression across the inspection table.',
  },
  {
    id: 'oil-spots',
    name: 'Oil Spots',
    summary: 'Lubricant or machine-oil contamination transferred during weaving or finishing.',
    inspectionNote: 'Detected as localized tonal anomalies against uniform fabric backgrounds.',
  },
  {
    id: 'slubs',
    name: 'Slubs',
    summary: 'Thickened, uneven yarn sections creating visible ridges in the woven cloth.',
    inspectionNote: 'Identified through surface texture variation under directional illumination.',
  },
  {
    id: 'other-irregularities',
    name: 'Other Fabric Irregularities',
    summary: 'Additional surface anomalies and weaving flaws included within the active 12+ development scope.',
    inspectionNote: 'Planned for systematic expansion toward 50+ categories through real mill validation.',
  },
];

export const TECHNOLOGY_PILLARS: TechnologyPillar[] = [
  {
    index: '01',
    title: 'Artificial Intelligence',
    description: 'Applies trained intelligence to recognize fabric irregularities consistently during inspection runs.',
  },
  {
    index: '02',
    title: 'Computer Vision',
    description: 'Continuously interprets live visual frames captured across the width of moving fabric rolls.',
  },
  {
    index: '03',
    title: 'Deep Learning',
    description: 'Supports pattern-based classification across multiple textile defect categories as the system matures.',
  },
  {
    index: '04',
    title: 'Industrial Camera Integration',
    description: 'Hardware-and-software camera setup engineered to mount directly onto existing manual inspection machines.',
  },
  {
    index: '05',
    title: 'Automated Fabric Inspection',
    description: 'Assists quality teams by inspecting fabric continuously rather than relying solely on manual eyes.',
  },
  {
    index: '06',
    title: 'Digital Defect Identification',
    description: 'Displays identified defect categories digitally on-screen, establishing a foundation for modern quality records.',
  },
];

export const TESTING_OPPORTUNITIES: TestingOpportunity[] = [
  {
    name: 'RSWM – Bhilwara',
    location: 'Bhilwara, Rajasthan',
    statusLabel: 'Testing Discussion / Opportunity',
    description: 'Exploratory engagement around real-world industrial fabric inspection testing conditions.',
  },
  {
    name: 'Ravi Exports',
    location: 'Textile Manufacturing Sector',
    statusLabel: 'Testing Discussion / Opportunity',
    description: 'Industry discussion focused on evaluating automated inspection in practical textile operations.',
  },
  {
    name: 'Textile Industry Contacts in Surat',
    location: 'Surat, Gujarat',
    statusLabel: 'Testing Discussion / Opportunity',
    description: 'Ongoing outreach and conversations with textile professionals in the Surat manufacturing hub.',
  },
];

export const CURRENT_GOALS = [
  'Conduct real-world industrial testing.',
  'Evaluate detection performance in actual production conditions.',
  'Collect industry feedback.',
  'Improve the product based on manufacturing requirements.',
  'Establish industry partnerships.',
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: 'Google Startup Buildathon',
    category: 'Competition Recognition',
    highlights: [
      'Selected among the Top 10 startups across Rajasthan.',
      'Participation and innovation recognition for developing Weave Kiran, an AI-powered fabric defect detection solution.',
    ],
  },
  {
    index: '02',
    title: 'IQTSX 2026 – Sanrachna',
    category: 'Innovation & Startup Ecosystem',
    highlights: [
      'Selected among the Top 15 startups across India for the Final Round of Sanrachna 2026.',
      'Venue: Yashobhoomi, New Delhi.',
    ],
  },
  {
    index: '03',
    title: 'Bharat Pitchathon 5.0 – Headstart Jaipur',
    category: 'Startup Pitch Programme',
    highlights: [
      'Selected among the Top 10 startups across Jaipur, showcasing Weave Kiran as an emerging textile technology innovation.',
      'Received special recognition from the Head of Headstart Jaipur.',
    ],
  },
  {
    index: '04',
    title: 'Weave Kiran Product Development',
    category: 'Product Milestone',
    highlights: [
      'AI-based defect detection solution developed.',
      'Camera and software integration completed.',
      'Progressed towards real textile industry testing.',
    ],
  },
];

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: 'Stage 01',
    title: 'Product Development',
    summary: 'AI-based fabric defect detection solution with integrated camera hardware and software.',
  },
  {
    stage: 'Stage 02',
    title: 'Industry Testing',
    summary: 'Testing and validation in real textile manufacturing environments on existing inspection machines.',
    isCurrent: true,
  },
  {
    stage: 'Stage 03',
    title: 'Product Expansion',
    summary: 'Expanding defect detection capabilities towards approximately 50 textile defect categories.',
  },
  {
    stage: 'Stage 04',
    title: 'Industry Deployment',
    summary: 'Making intelligent automated fabric inspection accessible and scalable for textile manufacturers.',
  },
];

export const COLLABORATION_NEEDS: CollaborationNeed[] = [
  {
    id: 'testing',
    index: '01',
    title: 'Industry Testing Support',
    description: 'Access to textile mills and production environments for real-world testing on existing inspection machines.',
    inquiryTopic: 'Industry Testing Support',
  },
  {
    id: 'funding',
    index: '02',
    title: 'Funding Support',
    description: 'Financial support to accelerate product development, industrial hardware readiness, and mill validation.',
    inquiryTopic: 'Funding Support',
  },
  {
    id: 'mentorship',
    index: '03',
    title: 'Industry Mentorship',
    description: 'Guidance from experienced textile manufacturing leaders and industrial technology professionals.',
    inquiryTopic: 'Industry Mentorship',
  },
  {
    id: 'guidance',
    index: '04',
    title: 'Technical & Industrial Guidance',
    description: 'Expert feedback to refine mounting, inspection workflows, and software output for actual mill requirements.',
    inquiryTopic: 'Technical & Industrial Guidance',
  },
];
