export type ProjectStatus = "Completed" | "In progress" | "Prototype";
export type ProjectCategory = "Web" | "Mobile" | "Full-stack";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  role: string;
  stack: string[];
  features: string[];
  learned: string[];
  status: ProjectStatus;
  categories: ProjectCategory[];
  screenshotOrientation?: "portrait" | "landscape";
  logo?: {
    src: string;
    alt: string;
  };
  github?: string;
  live?: string;
  screenshots?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "jeep-ps-tracker",
    name: "Jeep PS Tracker",
    summary:
      "A real-time jeepney tracking concept for students and drivers with flexible schedules.",
    problem:
      "Students in the area cannot easily know where jeepneys are, and trip times vary rather than following fixed schedules.",
    role: "Solo developer for design, backend, and mobile application.",
    stack: ["MySQL", "Laravel", "React", "React Native"],
    features: [
      "Driver phone GPS broadcasting",
      "Real-time jeepney tracking for students",
      "Student-to-driver messaging",
      "Admin dashboard",
      "Separate student, driver, and admin interfaces",
    ],
    learned: [
      "Designing for flexible schedules instead of fixed timetables",
      "Working with real-time location data",
      "Structuring one system for three distinct user roles",
    ],
    status: "In progress",
    categories: ["Full-stack", "Mobile"],
    logo: {
      src: "/projects/jeep-ps-tracker/logo.png",
      alt: "Jeep PS Tracker logo",
    },
    screenshots: [
      {
        src: "/projects/jeep-ps-tracker/login.jpg",
        alt: "Jeep PS Tracker login screen with demo credentials hidden",
        caption: "Login",
      },
      {
        src: "/projects/jeep-ps-tracker/student1.jpg",
        alt: "Student map screen showing a route and jeepney markers",
        caption: "Student 1 - Map",
      },
      {
        src: "/projects/jeep-ps-tracker/student2.jpg",
        alt: "Student trip planner with boarding and drop-off stops",
        caption: "Student 2 - Trip planner",
      },
      {
        src: "/projects/jeep-ps-tracker/student3.jpg",
        alt: "Student messages screen with private message details hidden",
        caption: "Student 3 - Messages",
      },
      {
        src: "/projects/jeep-ps-tracker/student4.jpg",
        alt: "Student favorites screen showing a saved jeepney route",
        caption: "Student 4 - Favorites",
      },
      {
        src: "/projects/jeep-ps-tracker/driver1.jpg",
        alt: "Driver duty screen with availability and location sharing controls",
        caption: "Driver 1 - Duty",
      },
      {
        src: "/projects/jeep-ps-tracker/driver2.jpg",
        alt: "Driver trip history with daily summary and completed trips",
        caption: "Driver 2 - Trip history",
      },
      {
        src: "/projects/jeep-ps-tracker/driver3.jpg",
        alt: "Driver messages screen with private message details hidden",
        caption: "Driver 3 - Messages",
      },
    ],
  },
  {
    slug: "lumbarong",
    name: "LumBarong",
    summary:
      "A Filipino e-commerce platform connecting shoppers with artisans offering Barong Tagalog, Filipiniana, and local heritage crafts.",
    problem:
      "Filipino artisans need an online storefront to showcase traditional clothing and heritage crafts to a wider audience.",
    role: "Full-stack developer",
    stack: ["Laravel 11", "PHP", "Blade", "Alpine.js", "Tailwind CSS", "MySQL", "Vite"],
    features: [
      "Product catalog with categories and seller-managed listings",
      "Shopping cart, checkout, and order management",
      "Buyer and seller accounts with role-based workflows",
      "Buyer-seller messaging and order notifications",
      "Returns, refunds, product reviews, and wishlists",
    ],
    learned: [
      "Building end-to-end e-commerce workflows with Laravel",
      "Modeling product, seller, and order data in MySQL",
      "Designing distinct workflows for buyers and sellers",
    ],
    status: "In progress",
    categories: ["Full-stack", "Web"],
    screenshotOrientation: "landscape",
    logo: {
      src: "/projects/Lumbarong/Lumbarong%20Logo.png",
      alt: "LumBarong logo with a gold letter L on a dark blue background",
    },
    github: "https://github.com/ramsfromlu/Lumbarong",
    screenshots: [
      {
        src: "/projects/Lumbarong/Lumbarong1.jpg",
        alt: "LumBarong homepage showcasing a Filipiniana blouse",
        caption: "Home - Featured Filipiniana blouse",
      },
      {
        src: "/projects/Lumbarong/Lumbarong2.jpg",
        alt: "LumBarong product catalog with clothing listings and filters",
        caption: "Product catalog",
      },
      {
        src: "/projects/Lumbarong/Lumbarong3.jpg",
        alt: "LumBarong Assistant chat panel beside the product catalog",
        caption: "LumBarong Assistant",
      },
      {
        src: "/projects/Lumbarong/Lumbarong4.jpg",
        alt: "LumBarong product detail page with size, price, and shipping information",
        caption: "Product details",
      },
    ],
  },
];
