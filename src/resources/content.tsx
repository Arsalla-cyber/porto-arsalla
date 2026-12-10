import { About, Blog, Gallery, Home, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Arsalla",
  lastName: "Sintaka",
  name: `Arsalla Jumanuar Sintaka`,
  role: "Frontend Engineer || UI/UX Designer",
  avatar: "/images/avatar.jpg",
  email: "arsalajumanuar@gmail.com",
  location: "Asia/Jakarta", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Bahasa"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/once-ui-system",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arsallajumanuar/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/once_ui/",
    essential: false,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@once_ui",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Welcome to {person.firstName}'s Portfolio</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Cakrawala</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Student
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      Computer Science undergraduate with practical experience in Frontend,  UI/UX Design and Functional ERP.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        {person.firstName} is a {person.location.split("/")[1]?.replace("_", " ")}-based{" "}
        {person.role.toLowerCase()} with a passion for transforming complex challenges into simple,
        elegant design solutions. Their work spans digital interfaces, interactive experiences, and
        the convergence of design and technology.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "PT CTECH ERP INDONESIA",
        timeframe: "Feb 2026 - Aug 2026",
        role: "Assistant Functional ERP Odoo",
        achievements: [
          <>
            ERP Training & Curriculum Development: Developed interactive training decks and structured assessments covering core Odoo modules including Inventory, Accounting, CRM, Sales, Purchasing, Point of Sale (POS), and Manufacturing featuring 5 quiz topics per module with 5 varied questions each. 
            Utilized Microsoft PowerPoint to educate prospective users and evaluate system comprehension. 
          </>,
          <>
            Technical Documentation & Data Onboarding: Authored a comprehensive user manual book detailing automated company data import workflows and error-troubleshooting guides for Odoo end users. 
            Utilized hands-on functional testing across multiple Odoo modules to streamline data migration and minimize user input errors. 
          </>,
          <>
            Database Migration & System Operations: Executed cross-server database migrations across Odoo versions 17, 18, and 19 into newly provisioned server environments. 
            Utilized Termux CLI tools to ensure smooth database transfers and uninterrupted system readiness. 
          </>
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Wadah Kerja – Cakrawala University's Project",
        timeframe: "2024",
        role: "UI/UX Designer, Prototyping ",
        achievements: [
          <>
            End-to-End UI/UX Design: Designed a LinkedIn-inspired professional networking and recruitment web platform featuring applicant profiles, portfolio showcases, and job-seeking workflows from low-fidelity wireframes to high-fidelity interactive prototypes. 
            Utilized Figma to deliver developer-ready designs for front-end implementation. 
          </>,
          <>
            User-Centered Design Process: Applied the 5-stage Design Thinking framework (Empathize, Define, Ideate, Prototype, and Test) to structure intuitive navigation and validate interface usability for both job seekers and recruiters. 
          </>,
          
        ],
        images: [],
      },
      {
        company: "3D Animation Course - Cakrawala University",
        timeframe: "2024",
        role: "Frontend Engineer, UI/UX Designer",
        achievements: [
          <>
            3D Character Blocking & Pacing: Developed foundational character movement and subtle motion sequences using capsule-based character rigs to establish scene timing and narrative flow. Utilized Blender’s Timeline editor to keyframe poses and validate story alignment during the pre-production blocking phase. 
          </>,
          
        ],
        images: [],
      },
      

    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Cakrawala University",
        description: <>Undergraduate in Computer Science.</>,
      },
      {
        name: "Ponpes Modern Al-Ikhlash",
        description: <>2018 - 2024</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Figma",
        description: <>Able to prototype in Figma with Once UI with unnatural speed.</>,
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Next.js",
        description: <>Building next gen apps with Next.js + Once UI + Supabase.</>,
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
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

export { person, social, home, about, blog, work, gallery };
