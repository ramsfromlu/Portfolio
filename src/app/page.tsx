import { Portfolio } from "@/components/portfolio";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ramil Merida Bonifacio",
    email: "ramsfromlu@gmail.com",
    url: "https://ramil-bonifacio.vercel.app",
    sameAs: ["https://github.com/ramsfromlu"],
    jobTitle: "IT Student and Aspiring Full-Stack Developer",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Portfolio />
    </>
  );
}
