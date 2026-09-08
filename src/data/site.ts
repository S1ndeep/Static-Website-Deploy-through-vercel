// ============================================================
// Sri Chanukya School — Centralized Content Configuration
// ============================================================
// Verified School Details:
// Established: 2000 (25+ Years of Cultivating Potential)
// Location: Near APGVB Bank, Pinnintipeta, Andhra Pradesh - 532430
// Leadership: Metta Vaikuntarao (Founder & Correspondent), Metta Suguna Kumari (Principal)
// State Record: 593 / 600 in AP SSC 2026 by Hanumanthu Gnana Manideep
// ============================================================

export const siteConfig = {
  // ─── Core Identity ─────────────────────────────────────────
  name: "Sri Chanukya School",
  shortName: "Sri Chanukya",
  tagline: "Educating Minds with Artificial Intelligence",
  secondaryTagline: "Building Bright Minds. Shaping Better Futures.",
  domain: "https://www.srichanukyaschool.com",
  locale: "en-IN",
  location: "Pinnintipeta",
  establishedYear: 2000,
  yearsOfExcellence: "25+",
  board: "Andhra Pradesh State Board (AP SSC)",
  gradesOffered: "Playschool, Nursery to 10th Class",
  medium: "English Medium",

  // ─── SEO ───────────────────────────────────────────────────
  seo: {
    title: "Sri Chanukya School, Pinnintipeta — 25+ Years of Excellence | AI, Robotics & IIT-JEE Foundation",
    description:
      "Sri Chanukya School in Pinnintipeta (AP) offers 25+ years of excellence from Playschool to Class 10. Featuring AI-powered learning, Robotics, Coding, IIT-JEE & NEET foundation programmes. 593/600 AP SSC state topper record.",
    keywords: [
      "Sri Chanukya School",
      "Sri Chanukya School Pinnintipeta",
      "schools in Pinnintipeta",
      "best school in Pinnintipeta",
      "AP SSC 593 marks school Pinnintipeta",
      "AI education school Andhra Pradesh",
      "Metta Vaikuntarao school",
      "IIT JEE foundation school Pinnintipeta",
      "Robotics and coding school",
    ],
    ogImage: "/images/achievements/ssc-topper-banner.jpg",
  },

  // ─── Verified Contact Information ─────────────────────────
  contact: {
    address: "Near APGVB Bank, Pinnintipeta, Andhra Pradesh, PIN: 532430",
    phone: "+91 8919596497",
    officePhone: "+91 9491106332",
    whatsapp: "+91 8790417789",
    email: "info@srichanukyaschool.com",
    mapEmbedUrl: "https://maps.app.goo.gl/rKRKNNk1jkxw651K6",
    mapCoordinates: { lat: 18.2949, lng: 84.0069 },
    workingHours: "Monday – Saturday: 8:30 AM – 4:30 PM",
    transport: "Safe school bus & van transportation covering a 20 km radius across Pinnintipeta and surrounding areas",
  },

  // ─── Social Media ──────────────────────────────────────────
  social: {
    whatsapp: "https://wa.me/918790417789",
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },

  // ─── Navigation ────────────────────────────────────────────
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Campus", href: "/campus" },
    { label: "Activities", href: "/activities" },
    { label: "Achievements", href: "/achievements" },
    { label: "Events", href: "/events" },
    { label: "Admissions", href: "/admissions" },
    { label: "Contact", href: "/contact" },
  ],

  // ─── Hero Section ──────────────────────────────────────────
  hero: {
    badge: "25+ Years of Cultivating Potential • Estd. 2000",
    headline: ["Inspiring Young Minds.", "Building Future Leaders."],
    subtext:
      "With 25+ years of trusted excellence, Sri Chanukya School prepares students from Playschool to Class 10 with AI-powered learning, robotics, coding, and comprehensive IIT-JEE & NEET foundation programmes.",
    ctaPrimary: { label: "Explore Sri Chanukya", href: "#why-chanukya" },
    ctaSecondary: { label: "Admissions Enquiry", href: "/admissions" },
  },

  // ─── Emotional Statement ───────────────────────────────────
  emotionalStatement: {
    line1: "Every child carries a world of possibility.",
    line2: "We help them discover it.",
  },

  // ─── Specialized Academic Programmes ───────────────────────
  specializedProgrammes: [
    {
      title: "AI-Powered Learning",
      description: "Modern smart classrooms harnessing artificial intelligence to personalize and accelerate student understanding.",
    },
    {
      title: "Robotics & Coding Labs",
      description: "Hands-on coding, micro-controllers, and robotics kits equipping students with computational future skills.",
    },
    {
      title: "IIT-JEE & NEET Foundation",
      description: "Rigorous analytical and conceptual coaching from middle school to build strong competitive exam readiness.",
    },
    {
      title: "Expert & Caring Faculty",
      description: "Dedicated subject specialists with decades of experience mentoring students to top board ranks.",
    },
  ],

  // ─── Why Sri Chanukya (Feature Cards) ──────────────────────
  features: [
    {
      title: "Smart AI Learning",
      description:
        "Educating minds with artificial intelligence and digital interactive classrooms tailored to modern curricula.",
      icon: "brain" as const,
    },
    {
      title: "Robotics & Coding",
      description:
        "Active student workshops in computer logic, basic programming, and robotics hardware kits.",
      icon: "cpu" as const,
    },
    {
      title: "IIT-JEE & NEET Foundation",
      description:
        "Integrated conceptual training in Physics, Chemistry, Biology, and Advanced Mathematics.",
      icon: "flask" as const,
    },
    {
      title: "Creativity & Expression",
      description:
        "Nurturing artistic talent, public speaking, drawing, and cultural appreciation through vibrant programs.",
      icon: "palette" as const,
    },
    {
      title: "Sports & 20km Transport",
      description:
        "Large sports and play areas with structured athletic training, plus dedicated school transport covering a 20km radius.",
      icon: "trophy" as const,
    },
    {
      title: "25+ Years of Character",
      description:
        "Instilling discipline, ethical integrity, respect, and leadership rooted in our 25-year educational heritage.",
      icon: "heart" as const,
    },
  ],

  // ─── Philosophy Journey ────────────────────────────────────
  philosophy: {
    title: "Our Educational Philosophy",
    subtitle: "A journey from curiosity to leadership",
    stages: [
      {
        title: "Curiosity",
        description: "We spark the desire to question, explore, and wonder about the world.",
      },
      {
        title: "Exploration",
        description: "Students dive deep into subjects through hands-on laboratory experiments and coding projects.",
      },
      {
        title: "Understanding",
        description: "Knowledge transforms into genuine conceptual mastery under expert faculty guidance.",
      },
      {
        title: "Confidence",
        description: "Students develop self-assurance through regular presentations, tests, and Olympiads.",
      },
      {
        title: "Leadership",
        description: "Young leaders emerge with academic brilliance and strong moral character, ready for the future.",
      },
    ],
  },

  // ─── Day at School Timeline ────────────────────────────────
  dayTimeline: [
    { label: "Morning", activity: "Assembly & Value Thought", icon: "sunrise" as const },
    { label: "Discover", activity: "Conceptual Theory & Math", icon: "search" as const },
    { label: "Learn", activity: "AI & Smart Classroom Sessions", icon: "bookOpen" as const },
    { label: "Experiment", activity: "Science & Robotics Labs", icon: "flask" as const },
    { label: "Create", activity: "Coding, Arts & Expression", icon: "palette" as const },
    { label: "Play", activity: "Sports & Physical Wellness", icon: "trophy" as const },
    { label: "Reflect", activity: "Doubt Clearing & Daily Review", icon: "sparkles" as const },
  ],

  // ─── Campus Facilities ─────────────────────────────────────
  campus: {
    title: "Explore Our Campus",
    subtitle: "Where learning comes alive in every corner",
    categories: [
      { title: "Classrooms", description: "Modern, interactive smart learning spaces with digital displays", image: "/images/campus/classrooms.jpg" },
      { title: "Laboratories", description: "State-of-the-art physics, chemistry, and biology practical labs", image: "/images/campus/laboratories.jpg" },
      { title: "Library", description: "Spacious multi-level reading halls with rich academic literature", image: "/images/campus/library.jpg" },
      { title: "Sports", description: "Athletic synthetic running track, soccer turf, and recreational grounds", image: "/images/campus/sports.jpg" },
      { title: "Technology", description: "Modern computing lab with robotics workstations and AI learning tools", image: "/images/campus/technology.jpg" },
      { title: "Campus Life", description: "Vibrant, green, secure learning environment in Pinnintipeta", image: "/images/campus/campus-front.jpg" },
    ],
  },

  // ─── Student Life Activities ───────────────────────────────
  studentLife: {
    title: "Learning Doesn't Stop When the Bell Rings",
    categories: [
      "Sports & Athletics",
      "Robotics & Coding Clubs",
      "IIT-JEE & NEET Study Circles",
      "Science Exhibitions",
      "Cultural Celebrations",
      "House Competitions",
      "Community Outreach",
    ],
  },

  // ─── Verified Achievements & Milestones ────────────────────
  achievements: {
    counters: [
      { label: "Years of Excellence", value: 25, suffix: "+" },
      { label: "AP SSC Top Score", value: 593, suffix: "/600" },
      { label: "Transport Coverage", value: 20, suffix: " km" },
      { label: "Grades & Playschool", value: 12, suffix: "+ Levels" },
    ],
    stateTopper: {
      studentName: "Hanumanthu Gnana Manideep",
      studentNameTelugu: "హనుమంతు జ్ఞాన మణిదీప్",
      score: "593 / 600",
      exam: "AP SSC Board Examinations 2026",
      headlineTelugu: "10వ తరగతి ఫలితాల్లో శ్రీ చాణక్య స్కూల్ ప్రభంజనం – 600కి 593 మార్కులతో హనుమంతు జ్ఞాన మణిదీప్",
      bannerImage: "/images/achievements/ssc-topper-banner.jpg",
      details:
        "In the prestigious Andhra Pradesh Class 10 (SSC) Board Examinations, Sri Chanukya School student Hanumanthu Gnana Manideep achieved a stellar milestone of 593 marks out of 600, establishing the school as a premier center of scholastic excellence in the region.",
    },
    highlights: [
      {
        year: "2026",
        title: "593/600 in AP SSC Board Exams — Hanumanthu Gnana Manideep",
        description:
          "Outstanding milestone achievement scoring 593 out of 600 in the AP SSC 10th Class Board Examinations.",
        image: "/images/achievements/ssc-topper-banner.jpg",
      },
      {
        year: "25+ Yrs",
        title: "Over 25 Years of Nurturing Future Generations",
        description:
          "Founded in the year 2000, Sri Chanukya School has mentored thousands of successful students into engineering, medicine, and leadership.",
        image: "/images/campus/campus-front.jpg",
      },
    ],
  },

  // ─── School Events ─────────────────────────────────────────
  events: [
    {
      title: "Annual Day Celebrations",
      date: "Scheduled Annually",
      description: "A grand celebration of student achievements, cultural dances, awards ceremony, and school spirit.",
      image: "/images/campus/campus-front.jpg",
      upcoming: true,
    },
    {
      title: "Science & Robotics Exhibition",
      date: "Scheduled Annually",
      description: "Young innovators showcase working electronics, robotics models, and scientific research.",
      image: "/images/campus/technology.jpg",
      upcoming: true,
    },
    {
      title: "Annual Sports Meet",
      date: "Scheduled Annually",
      description: "Athletic track competitions, team football, and physical wellness drills across school houses.",
      image: "/images/campus/sports.jpg",
      upcoming: true,
    },
    {
      title: "Cultural & Festival Celebrations",
      date: "Year-Round",
      description: "Celebrating Indian heritage, national holidays, and regional festivals with pride and unity.",
      image: "/images/campus/library.jpg",
      upcoming: true,
    },
  ],

  // ─── Verified Leadership ───────────────────────────────────
  principal: {
    name: "Metta Vaikuntarao & Metta Suguna Kumari",
    designation: "Founder, Correspondent & Principal",
    qualifications: "M.Sc., B.Ed.",
    image: "/images/campus/campus-front.jpg",
    founderName: "Metta Vaikuntarao, M.Sc., B.Ed.",
    principalName: "Metta Suguna Kumari, M.Sc., B.Ed.",
    message:
      "For over 25 years since our inception in the year 2000, Sri Chanukya School has stood as a beacon of quality education in Pinnintipeta. By blending artificial intelligence and modern technology with timeless values and strong academic rigor, we empower every child to reach their highest potential. Our recent milestone of 593/600 in AP SSC by Hanumanthu Gnana Manideep is a testament to the sincere dedication of our mentors and students.",
  },

  // ─── Testimonials ──────────────────────────────────────────
  testimonials: [] as {
    name: string;
    role: string;
    quote: string;
    image: string;
  }[],

  // ─── Admissions ────────────────────────────────────────────
  admissions: {
    headline: "Admissions Open for Academic Session 2025–26 & 2026–27",
    description:
      "Give your child the advantage of 25+ years of educational excellence, AI-powered smart learning, robotics, coding, and IIT-JEE / NEET foundation coaching from Playschool to Class 10.",
    academicYear: "2025-26 & 2026-27",
    eligibility: "Playschool, Nursery to Class 10 (English Medium, AP State Board)",
    process: [
      "Submit an enquiry online or visit the school office near APGVB Bank, Pinnintipeta",
      "Campus walkthrough & interaction with academic coordinators",
      "Document verification (Birth certificate, photos, previous report card)",
      "Enrolment confirmation & student kit distribution",
    ],
    documents: [
      "Student Birth Certificate copy",
      "Recent passport photographs (Student & Parents)",
      "Previous School Transfer Certificate (TC) for Class 1 & above",
      "Marks progress report from previous school",
      "Aadhaar card copy (Student & Parents)",
      "Address proof (APGVB bank passbook / Ration card / Electricity bill)",
    ],
    importantDates: [
      { event: "Admissions Open", date: "Currently Active" },
      { event: "Office Timings", date: "Monday – Saturday: 8:30 AM – 4:30 PM" },
    ],
    enquiryNote: "Admissions currently open for Playschool, Nursery to Class 10. Call +91 8919596497 or WhatsApp +91 8790417789 for instant support.",
  },

  // ─── About Page Content ────────────────────────────────────
  about: {
    story:
      "Established in the year 2000, Sri Chanukya School has completed over 25 glorious years of cultivating potential in Pinnintipeta, Andhra Pradesh. Founded by visionary educators Metta Vaikuntarao (M.Sc., B.Ed.) and Metta Suguna Kumari (M.Sc., B.Ed.), the institution has consistently evolved to meet the demands of modern education. Today, the school pioneers AI-powered learning, robotics, coding labs, and integrated IIT-JEE and NEET foundation programmes, ensuring students are thoroughly prepared for the competitive landscape.",
    vision:
      "To be a premier educational institution empowering students with artificial intelligence, deep scientific inquiry, and ethical leadership to shape better futures.",
    mission:
      "To provide an innovative, values-centered education that blends 25+ years of pedagogical expertise with advanced technology, robotics, and competitive exam foundations for every child.",
    values: [
      { title: "25+ Years Legacy", description: "Proven educational track record serving generations of successful students since 2000." },
      { title: "AI & Future Skills", description: "Pioneering artificial intelligence, coding, and robotics labs in school curricula." },
      { title: "Competitive Edge", description: "Integrated IIT-JEE and NEET foundation coaching built directly into school hours." },
      { title: "Academic Rigor", description: "Proven board excellence demonstrated by top state milestones such as 593/600 in AP SSC." },
      { title: "Discipline & Values", description: "Nurturing respectful, culturally rooted, and socially responsible citizens." },
      { title: "Safe 20km Transport", description: "Ensuring secure, reliable daily transit covering a 20 km radius around Pinnintipeta." },
    ],
  },

  // ─── Academics ─────────────────────────────────────────────
  academics: {
    levels: [
      {
        title: "Playschool & Pre-Primary",
        description: "Engaging, playful, and joyful foundational learning nurturing early language, numbers, and curiosity in a safe environment.",
        grades: "Playschool, Nursery, LKG, UKG",
      },
      {
        title: "Primary School (Class 1 - 5)",
        description: "Strong conceptual literacy, mathematical foundations, environmental studies, and introductory digital exposure.",
        grades: "Class 1 to Class 5",
      },
      {
        title: "Middle School (Class 6 - 8)",
        description: "Transitioning into IIT-JEE and NEET foundation modules, integrated science laboratories, basic coding, and robotics kits.",
        grades: "Class 6 to Class 8",
      },
      {
        title: "Secondary School (Class 9 - 10)",
        description: "Rigorous AP SSC Board Examination preparation, advanced mathematics, analytical reasoning, and specialized Olympiad coaching.",
        grades: "Class 9 and Class 10",
      },
    ],
    approach: [
      "AI-Powered Interactive Classrooms",
      "Integrated IIT-JEE & NEET Foundation Modules",
      "Hands-On Robotics & Basic Coding Programmes",
      "Comprehensive AP SSC Board Exam Training",
      "Dedicated Science Practical Laboratories",
      "Safe Bus Transit Covering 20km Radius",
    ],
  },

  // ─── Footer ────────────────────────────────────────────────
  footer: {
    description:
      "Sri Chanukya School, Pinnintipeta (Estd. 2000) — 25+ Years of Cultivating Potential. Educating minds with Artificial Intelligence, Robotics, and IIT-JEE/NEET foundation.",
    quickLinks: [
      { label: "About Us", href: "/about" },
      { label: "Academics", href: "/academics" },
      { label: "Admissions", href: "/admissions" },
      { label: "Campus", href: "/campus" },
      { label: "Activities", href: "/activities" },
      { label: "Achievements", href: "/achievements" },
      { label: "Contact", href: "/contact" },
    ],
    copyright: `© ${new Date().getFullYear()} Sri Chanukya School, Pinnintipeta. All rights reserved.`,
    legalLinks: [
      { label: "AP State Board Affiliated", href: "/about" },
      { label: "Estd. 2000", href: "/about" },
    ],
  },
} as const;

// Type exports
export type SiteConfig = typeof siteConfig;
export type NavItem = (typeof siteConfig.navigation)[number];
export type Feature = (typeof siteConfig.features)[number];
export type PhilosophyStage = (typeof siteConfig.philosophy.stages)[number];
export type TimelineItem = (typeof siteConfig.dayTimeline)[number];
export type CampusCategory = (typeof siteConfig.campus.categories)[number];
export type SchoolEvent = (typeof siteConfig.events)[number];
export type AcademicLevel = (typeof siteConfig.academics.levels)[number];
