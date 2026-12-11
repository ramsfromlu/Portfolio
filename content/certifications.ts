export type Certification = {
  title: string;
  issuer: string;
  date: string;
  type: "Completion" | "Participation";
};

export const certifications: Certification[] = [
  { title: "Arduino For Beginners - 2025 Complete Course", issuer: "Udemy", date: "December 10, 2025", type: "Completion" },
  { title: "Arduino Masterclass For Beginners: AI, Robotics & ChatGPT", issuer: "Udemy", date: "December 11, 2025", type: "Completion" },
  { title: "Cyber Security Webinar 2025 — Mobile Application Security", issuer: "Laguna University CCS Summit", date: "October 1, 2025", type: "Participation" },
  { title: "Introduction to Secure Coding Practices", issuer: "Laguna University CCS Summit", date: "October 1, 2025", type: "Participation" },
  { title: "The Road to IT Consulting", issuer: "Laguna University College of Computing Studies", date: "April 7, 2025", type: "Participation" },
  { title: "Transforming Industries Through Technology", issuer: "Laguna University College of Computing Studies", date: "April 8, 2025", type: "Participation" },
  { title: "Chatbot using Natural Language Processing with Regex", issuer: "Laguna University College of Computing Studies", date: "March 14, 2024", type: "Participation" },
  { title: "Basics of Power BI: Pros and Cons", issuer: "Laguna University College of Computing Studies", date: "March 15, 2024", type: "Participation" },
];
