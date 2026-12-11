export type SkillLevel = "Comfortable" | "Working knowledge" | "Learning";

export type Skill = {
  name: string;
  level: SkillLevel;
};

export type SkillGroup = {
  area: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    area: "Frontend and Mobile",
    skills: [
      { name: "React", level: "Comfortable" },
      { name: "React Native", level: "Comfortable" },
      { name: "HTML / CSS", level: "Comfortable" },
      { name: "JavaScript", level: "Working knowledge" },
      { name: "Tailwind CSS", level: "Comfortable" },
    ],
  },
  {
    area: "Backend and Database",
    skills: [
      { name: "PHP", level: "Working knowledge" },
      { name: "Laravel", level: "Working knowledge" },
      { name: "MySQL", level: "Working knowledge" },
    ],
  },
  {
    area: "Tools and Hardware",
    skills: [
      { name: "Git / GitHub", level: "Working knowledge" },
      { name: "PC assembly and troubleshooting", level: "Comfortable" },
      { name: "Arduino", level: "Learning" },
    ],
  },
  {
    area: "Special Interests",
    skills: [
      { name: "Problem-solving", level: "Comfortable" },
      { name: "Cybersecurity awareness", level: "Learning" },
      { name: "Power BI and business analytics", level: "Learning" },
    ],
  },
];
