export type Profile = {
  name: string;
  photo?: string;
  title: string;
  intro: string;
  careerGoal: string;
  location: string;
  email: string;
  address: string;
  github: string;
  // TODO: Add a LinkedIn URL when available; the Contact section hides the chip otherwise.
  linkedin?: string;
  resume: string;
};

export const profile: Profile = {
  name: "Ramil Bonifacio",
  photo: "/profile.jpg",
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
