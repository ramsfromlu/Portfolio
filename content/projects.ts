export type ProjectStatus = "Completed" | "In progress" | "Prototype";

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
  category: "Web" | "Mobile" | "Full-stack";
  github?: string;
  live?: string;
  screenshot?: string;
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
    category: "Full-stack",
  },
];
