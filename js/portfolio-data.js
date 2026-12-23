/**
 * Portfolio Data Configuration
 * --------------------------------------------------------------------------
 * Edit this single file to personalize your landing page — your name, bio,
 * featured products, case studies, principles, experience, and contact info.
 */
window.PORTFOLIO_DATA = {
  profile: {
    monogram: 'YN',
    name: 'Your Name',
    role: 'Product Designer & Builder',
    headlineHTML: 'Designing thoughtful software products that <em>endure.</em>',
    summary:
      'I partner with founders and engineering teams to turn complex workflows into calm, durable digital products—from early framing to shipped interfaces.',
    location: 'Based in Bengaluru · Worldwide',
    availability: 'Available for Q1 2027 collaborations',
    captionNote: 'Studio Desk — 08:40',
    email: 'hello@example.com',
    heroImage: 'assets/hero-studio.jpg',
    heroImageAlt:
      'Minimalist product studio desk in warm morning sunlight with laptop, notebook, ceramic cup, and terracotta pen',
    footerNote: '© 2026 Your Name. All rights reserved.',
    facts: [
      { value: '7+ yrs', label: 'Shipping digital products' },
      { value: '18', label: 'Zero-to-one launches' },
      { value: 'Web & iOS', label: 'Primary platforms' },
    ],
    aboutParagraphs: [
      'My work sits at the seam between product strategy, interaction design, and front-end engineering. I enjoy projects where clarity matters more than spectacle—tools people return to every morning and quietly trust.',
      'Before working independently, I led product design across early-stage SaaS, developer tooling, and consumer utility teams. Today I help small, ambitious teams go from rough thesis to a cohesive product ready for real customers.',
    ],
    capabilities: [
      'Product Strategy',
      'End-to-End UX/UI',
      'Rapid Prototyping',
      'Design Systems',
      'Interaction Craft',
      'Front-end (HTML/CSS/JS)',
      'User Research',
      'Zero-to-One MVPs',
    ],
    socials: [
      { label: 'GitHub', href: 'https://github.com/ques02' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'X / Twitter', href: 'https://x.com' },
      { label: 'Read.cv', href: 'https://read.cv' },
    ],
  },

  categories: ['All', 'Web Apps', 'Mobile', 'Design Systems', 'Tools'],

  projects: [
    {
      id: 'cadence',
      title: 'Cadence',
      category: 'Web Apps',
      year: '2026',
      summary:
        'A calm weekly planner and deep-work scheduler designed to protect uninterrupted focus blocks for distributed product teams.',
      impact: '+41% weekly retention',
      image: 'assets/project-cadence.jpg',
      imageAlt: 'Overhead studio photo of a laptop on travertine stone displaying the Cadence calm scheduling interface',
      role: 'Lead Product Designer',
      timeline: '14 Weeks',
      client: 'Cadence Labs (Demo)',
      challenge:
        'Modern calendars treat every 30-minute slot as equally interruptible. Teams were losing half their week to fragmented meetings without a lightweight way to defend focus time alongside shared visibility.',
      decisions: [
        'Replaced cluttered multi-color timelines with quiet tonal blocks that distinguish deep work, meetings, and flex space at a glance.',
        'Designed a keyboard-first weekly ritual view that takes under four minutes every Monday morning to lock priorities.',
        'Built real-time capacity cues directly into scheduling invites so teammates see trade-offs before sending a request.',
      ],
      outcomes: [
        { metric: '+41%', label: 'Increase in 8-week active retention' },
        { metric: '6.2 hrs', label: 'Average focus time reclaimed per week' },
        { metric: '4.9 / 5', label: 'Post-onboarding clarity score' },
      ],
      tags: ['Web App', 'Product Design', 'Prototyping', 'Design Tokens', 'Keyboard UX'],
    },
    {
      id: 'ledger',
      title: 'Ledger',
      category: 'Web Apps',
      year: '2025',
      summary:
        'Personal treasury and cash-flow forecasting built for independent consultants and small studios with irregular revenue.',
      impact: '2.4× faster monthly close',
      image: 'assets/project-ledger.jpg',
      imageAlt: 'Tablet on warm oatmeal linen showing the Ledger minimal cash-flow curve and bar visualization',
      role: 'Design & Front-end Lead',
      timeline: '10 Weeks',
      client: 'Self-initiated Concept',
      challenge:
        'Freelancers and boutique studios bounce between spreadsheets and bloated accounting suites built for enterprises. Answering "what is my safe runway?" took far too much manual reconciliation.',
      decisions: [
        'Centered the primary view around a single calm runway curve instead of dozens of dense accounting tables.',
        'Paired recurring invoice milestones with automatic tax-reserve projections to eliminate end-of-quarter surprises.',
        'Crafted progressive disclosure summaries so power users can drill into raw transactions only when needed.',
      ],
      outcomes: [
        { metric: '2.4×', label: 'Faster monthly reconciliation workflow' },
        { metric: '94%', label: 'Task completion in usability testing' },
        { metric: '12 sec', label: 'Median time to check cash runway' },
      ],
      tags: ['FinTech UX', 'Data Visualization', 'Responsive Web', 'Vanilla CSS'],
    },
    {
      id: 'forma',
      title: 'Forma System',
      category: 'Design Systems',
      year: '2025',
      summary:
        'A multi-platform design token architecture and accessible component library unifying web, iOS, and marketing surfaces.',
      impact: '3× faster UI delivery',
      image: 'assets/project-forma.jpg',
      imageAlt: 'Flat-lay photograph of ceramic tiles, brushed aluminum cylinders, and swatch cards representing the Forma design system',
      role: 'Systems Architect',
      timeline: '16 Weeks',
      client: 'Northstar Suite (Demo)',
      challenge:
        'Four product squads were shipping visually inconsistent components with duplicated CSS and mismatched contrast rules, slowing new feature delivery and creating maintenance debt.',
      decisions: [
        'Authored a semantic three-tier token layer (primitive, alias, component) supporting seamless light and dark theme parity.',
        'Documented every component with live states, keyboard behavior, spacing rationale, and copy-ready HTML/CSS patterns.',
        'Embedded automated WCAG contrast checks into the review pipeline so accessibility became default rather than an audit.',
      ],
      outcomes: [
        { metric: '3×', label: 'Faster UI handoff from concept to build' },
        { metric: '48', label: 'Accessible core components shipped' },
        { metric: '-62%', label: 'Reduction in style-related bug tickets' },
      ],
      tags: ['Design Tokens', 'Accessibility', 'Documentation', 'Component API', 'Figma'],
    },
    {
      id: 'fieldnotes',
      title: 'Fieldnotes',
      category: 'Mobile',
      year: '2025',
      summary:
        'Voice-first capture and structured synthesis app built for researchers, writers, and product leads gathering insights on the move.',
      impact: '38k beta captures',
      image: 'assets/project-fieldnotes.jpg',
      imageAlt: 'Smartphone on walnut wood beside an open sketchbook showing the Fieldnotes audio waveform canvas',
      role: 'Product Designer',
      timeline: '12 Weeks',
      client: 'Fieldnotes Mobile (Demo)',
      challenge:
        'Taking tidy notes during user interviews breaks eye contact and loses tone. Existing voice recorders produce unsearchable audio walls that rarely get reviewed after the session.',
      decisions: [
        'Reduced capture to a single thumb-reachable record control with subtle haptic markers for flagging key quotes live.',
        'Designed an instant transcript-to-themes review flow that links every insight directly back to the exact audio moment.',
        'Optimized typography and offline-first sync for comfortable reading in bright outdoor conditions.',
      ],
      outcomes: [
        { metric: '38k', label: 'Voice sessions logged in private beta' },
        { metric: '71%', label: 'Notes reviewed within 48 hours' },
        { metric: '1.1 sec', label: 'Cold launch to recording readiness' },
      ],
      tags: ['iOS & Android', 'Voice UI', 'Offline-first', 'Interaction Design'],
    },
    {
      id: 'meridian',
      title: 'Meridian Canvas',
      category: 'Tools',
      year: '2024',
      summary:
        'A visual workflow and API documentation studio enabling product engineers to map integrations alongside runnable specs.',
      impact: '-45% onboarding time',
      image: 'assets/project-meridian.jpg',
      imageAlt: 'External aluminum monitor on a pale concrete desk displaying the Meridian clean node workflow canvas',
      role: 'Lead Designer & Prototyper',
      timeline: '12 Weeks',
      client: 'Meridian DevTools (Demo)',
      challenge:
        'Engineering teams kept system diagrams in one tool and API documentation in another, causing integration specs to drift stale weeks after launch.',
      decisions: [
        'Built an infinite canvas with strict snap-to-grid rhythm so architecture diagrams stay clean without manual pixel nudging.',
        'Unified node inspection and live payload previews in a single calm side drawer to preserve spatial context.',
        'Created sharable read-only snapshots tailored for design reviews and partner onboarding.',
      ],
      outcomes: [
        { metric: '-45%', label: 'Shorter partner integration onboarding' },
        { metric: '4.2k', label: 'Maps created during launch quarter' },
        { metric: '89%', label: 'Developer satisfaction score' },
      ],
      tags: ['Developer Tool', 'Canvas UX', 'Documentation', 'Web App'],
    },
    {
      id: 'harbor',
      title: 'Harbor',
      category: 'Mobile',
      year: '2024',
      summary:
        'An unhurried travel companion that turns scattered confirmations and neighborhood pins into calm day-by-day itineraries.',
      impact: '4.8 App Store rating',
      image: 'assets/project-harbor.jpg',
      imageAlt: 'Smartphone resting on warm sandstone beside a folded paper map displaying the Harbor minimalist route map',
      role: 'Solo Maker',
      timeline: '8 Weeks',
      client: 'Independent Release',
      challenge:
        'Travel apps overwhelm travelers with ads, upsells, and rigid minute-by-minute schedules. Most people simply want their essential map pins, timings, and offline tickets in one serene place.',
      decisions: [
        'Stripped navigation down to two views: a gentle daily route map and an offline essentials card stack.',
        'Designed warm cartographic map styling inspired by printed field guides rather than noisy pin clusters.',
        'Added automatic time-zone adjustments and one-tap walking directions between adjacent stops.',
      ],
      outcomes: [
        { metric: '4.8', label: 'Average rating across early releases' },
        { metric: '100%', label: 'Offline reliability for saved trips' },
        { metric: '14k', label: 'Curated neighborhood itineraries' },
      ],
      tags: ['Mobile App', 'Cartography', 'Consumer Product', 'Independent Build'],
    },
  ],

  principles: [
    {
      number: '01',
      title: 'Frame before pixels',
      description:
        'Most interface problems are really framing problems. I start by mapping constraints, core user jobs, and trade-offs so every screen has a clear reason to exist.',
    },
    {
      number: '02',
      title: 'Prototype in the real medium',
      description:
        'Static mocks hide timing, friction, and edge cases. Moving quickly into clickable prototypes and live browser code reveals what truly feels effortless.',
    },
    {
      number: '03',
      title: 'Sweat the quiet details',
      description:
        'Generous whitespace, crisp typography, accessible contrast, and honest micro-interactions turn a usable tool into a product people genuinely enjoy opening.',
    },
  ],

  experience: [
    {
      period: '2024 — Present',
      role: 'Independent Product Designer & Builder',
      company: 'Selected Studios & Startups',
      summary:
        'Partnering with seed to Series B teams on zero-to-one product design, interactive prototypes, and scalable UI foundations.',
    },
    {
      period: '2021 — 2024',
      role: 'Senior Product Designer',
      company: 'Northstar Software',
      summary:
        'Led core workflow redesigns across web and mobile apps, lifting activation and establishing the company-wide design system.',
    },
    {
      period: '2019 — 2021',
      role: 'Product Designer',
      company: 'Canvas & Grain Digital',
      summary:
        'Designed and shipped client products across developer tooling, fintech, and collaborative productivity platforms.',
    },
  ],
};
