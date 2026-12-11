export type Profile = {
  name: string;
  title: string;
  intro: string;
  careerGoal: string;
  location: string;
  email: string;
  address: string;
  github: string;
  linkedin?: string;
  resume: string;
};

export const profile: Profile = {
  name: "Ramil Merida Bonifacio",
  title: "Business Analytics | Laravel PHP | Vite | MySQL",
  intro:
    "I build web and mobile apps as a student and I'm always learning something new, with a focus on clean, practical, user-friendly software.",
  careerGoal:
    "I'm looking for an entry-level full-stack developer role where I can build real products and grow with an experienced team. Long term, I want to become a software engineer who designs and leads complete applications.",
  location: "Jala-Jala, Rizal",
  email: "ramsfromlu@gmail.com",
  address: "J Delos Santos, Bagumbong, Jala-Jala, Rizal",
  github: "https://github.com/ramsfromlu",
  resume: "/BONIFACIO_CV.pdf",
};
