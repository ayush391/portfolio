import { profile, SITE_URL } from "@/content/profile";
import { ViewTransition } from "react";
import Experience from "./components/experience";
import Footer from "./components/footer";
import Header from "./components/header";
import Projects from "./components/projects";
import Skills from "./components/skills";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: `${profile.firstName} ${profile.lastName}`,
  jobTitle: profile.headline,
  url: SITE_URL,
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <ViewTransition enter="page-enter" exit="page-exit" default="none">
        <div>
          <main className="flex flex-col gap-16 py-12 md:gap-20 md:py-16">
            <Header />
            <Projects />
            <Experience />
            <Skills />
          </main>
          <Footer />
        </div>
      </ViewTransition>
    </>
  );
}
