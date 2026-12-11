export type TimelineItem = {
  title: string;
  organization: string;
  location: string;
  period: string;
  detail?: string;
};

export const education: TimelineItem[] = [
  {
    title: "Bachelor of Science in Information Technology — Business Analytics",
    organization: "Laguna University",
    location: "Laguna Sports Complex, Sta. Cruz, Laguna",
    period: "2023 - 2027",
    detail: "Expected graduation: 2027",
  },
  {
    title: "Senior High School",
    organization: "Arellano University",
    location: "Malabon, Metro Manila",
    period: "2019 - 2021",
    detail: "With Honor",
  },
  {
    title: "Junior High School",
    organization: "Arellano University",
    location: "Malabon, Metro Manila",
    period: "2015 - 2019",
    detail: "With Honor",
  },
  {
    title: "Elementary Education",
    organization: "Tonsuya Elementary School",
    location: "Malabon, Metro Manila",
    period: "2009 - 2015",
  },
];

export const experience: TimelineItem[] = [
  {
    title: "Student Developer",
    organization: "Personal and academic projects",
    location: "Philippines",
    period: "Present",
    detail:
      "Building web and mobile applications with PHP/Laravel, MySQL, React, and React Native.",
  },
];
