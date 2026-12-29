import type { About, Blog, Experience, Gallery, Home, Person, Social } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Arsalla",
  lastName: "Sintaka",
  name: "Arsalla Jumanuar Sintaka",
  role: "UI/UX Designer || Functional ERP",
  avatar: "/images/avatar-arsalla.jpg",
  email: "arsalajumanuar@gmail.com",
  location: "Asia/Jakarta", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  locationLabel: "South Jakarta, Indonesia",
  languages: ["English", "Bahasa"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arsallajumanuar/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:+6285138752517",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: `/api/og/generate?title=${encodeURIComponent(person.name)}`,
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role} based in ${person.locationLabel}.`,
  headline: <>Hi, I&apos;m {person.name}</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">UI/UX Designer</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Functional ERP
        </Text>
      </Row>
    ),
    href: "/experience",
  },
  subline: (
    <>
      Computer Science undergraduate specializing in UI/UX Design and Functional ERP — from
      wireframing and prototyping to Odoo functional onboarding.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in ${person.locationLabel}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        {person.name} is a Computer Science undergraduate with practical experience in UI/UX Design
        and Functional ERP, specializing in wireframing &amp; prototyping, Design Thinking, ERP
        functional onboarding, and user-centered interface design. Demonstrates strengths in Figma,
        Odoo functional modules, analytical thinking, and problem-solving, with experience in
        designing end-to-end prototypes from low-fidelity to high-fidelity and developing
        interactive Odoo learning and assessment materials.
        <br />
        <br />
        Passionate about user experience optimization, enterprise resource planning (ERP)
        implementation, and bridging business workflows with intuitive digital interfaces.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "PT CTECH ERP INDONESIA",
        timeframe: "2 Feb 2026 – 2 Aug 2026",
        role: "Assistance Functional ERP",
        achievements: [
          "ERP Training & Curriculum Development: Developed interactive training decks and structured assessments covering core Odoo modules—including Inventory, Accounting, CRM, Sales, Purchasing, Point of Sale (POS), and Manufacturing—featuring 5 quiz topics per module with 5 varied questions each. Utilized Microsoft PowerPoint to educate prospective users and evaluate system comprehension.",
          "Technical Documentation & Data Onboarding: Authored a comprehensive user manual book detailing automated company data import workflows and error-troubleshooting guides for Odoo end-users. Utilized hands-on functional testing across multiple Odoo modules to streamline data migration and minimize user input errors.",
          "Database Migration & System Operations: Executed cross-server database migrations across Odoo versions 17, 18, and 19 into newly provisioned server environments. Utilized Termux CLI tools to ensure smooth database transfers and uninterrupted system readiness.",
        ],
        images: [
          {
            src: "/images/projects/project-01/projek-odoo1.png",
            alt: "Odoo training courses overview — PT CTECH ERP Indonesia",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Wadah Kerja (Web Application Project) – Cakrawala University",
        timeframe: "Feb 2025 – Jun 2025",
        role: "UI/UX Designer",
        achievements: [
          "End-to-End UI/UX Design: Designed a LinkedIn-inspired professional networking and recruitment web platform featuring applicant profiles, portfolio showcases, and job-seeking workflows from low-fidelity wireframes to high-fidelity interactive prototypes. Utilized Figma to deliver developer-ready designs for front-end implementation.",
          "User-Centered Design Process: Applied the 5-stage Design Thinking framework (Empathize, Define, Ideate, Prototype, and Test) to structure intuitive navigation and validate interface usability for both job seekers and recruiters.",
        ],
        images: [],
      },
      {
        company: "3D Animation Coursework Project (Universitas Cakrawala) – Cakrawala University",
        timeframe: "Feb 2026 – Apr 2026",
        role: "Blocking Stage",
        achievements: [
          "3D Character Blocking & Pacing: Developed foundational character movement and subtle motion sequences using capsule-based character rigs to establish scene timing and narrative flow. Utilized Blender's Timeline editor to keyframe poses and validate story alignment during the pre-production blocking phase.",
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Cakrawala University",
        description: <>Computer Science · Sep 2024 – Aug 2028 · Cumulative GPA: 3.57/4.00</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Skills & Expertise",
    skills: [
      {
        title: "UI/UX Design",
        description: (
          <>
            Wireframing &amp; prototyping and user-centered interface design, from low-fidelity
            wireframes to high-fidelity interactive prototypes using Figma and the Design Thinking
            framework.
          </>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
          {
            name: "Wireframing & Prototyping",
          },
          {
            name: "Design Thinking",
          },
        ],
      },
      {
        title: "ERP Functional (Odoo)",
        description: (
          <>
            Hands-on functional onboarding, testing, and documentation across core Odoo modules,
            along with ERP database migration and system operations.
          </>
        ),
        tags: [
          {
            name: "Odoo",
          },
          {
            name: "Inventory",
          },
          {
            name: "Accounting",
          },
          {
            name: "CRM",
          },
          {
            name: "Sales",
          },
          {
            name: "Purchasing",
          },
          {
            name: "POS",
          },
          {
            name: "Manufacturing",
          },
          {
            name: "ERP Database Migration",
          },
          {
            name: "Technical Documentation",
          },
        ],
      },
      {
        title: "Tools",
        description: (
          <>
            Microsoft Office (Word, Excel, PowerPoint), Blender (3D blocking &amp; timeline), and
            Termux CLI.
          </>
        ),
        tags: [
          {
            name: "Microsoft Office",
          },
          {
            name: "Blender",
          },
          {
            name: "Termux",
          },
        ],
      },
      {
        title: "Soft Skills",
        description: (
          <>
            Analytical thinking, problem-solving, self-directed execution, adaptability, planning
            &amp; organizing, and active listening &amp; observation.
          </>
        ),
        tags: [
          {
            name: "Analytical Thinking",
          },
          {
            name: "Problem-Solving",
          },
          {
            name: "Self-Directed Execution",
          },
          {
            name: "Adaptability",
          },
          {
            name: "Planning & Organizing",
          },
          {
            name: "Active Listening & Observation",
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: `Blog – ${person.name}`,
  description: `Notes and writing by ${person.name}`,
  // Create new blog posts by adding a new .mdx file to src/content/blog
  // All posts will be listed on the /blog route
};

const experience: Experience = {
  path: "/experience",
  label: "Experience",
  title: `Experience – ${person.name}`,
  description: `UI/UX Design and Functional ERP experience by ${person.name}`,
  // Create new project pages by adding a new .mdx file to src/content/experience
  // All projects will be listed on the /home and /experience routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, home, about, blog, experience, gallery };
