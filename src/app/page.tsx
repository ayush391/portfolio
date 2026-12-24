import {
  getExperience,
  getProfile,
  getProjects,
  getSocialLinks,
} from "@/sanity/lib/queries";
import { ViewTransition } from "react";
import Experience from "./components/experience";
import Footer from "./components/footer";
import Header from "./components/header";
import Projects from "./components/projects";
import SectionNav from "./components/section-nav";
import Skills from "./components/skills";
import { SITE_URL } from "./site";

export default async function Home() {
  const [profile, projects, jobs, socials] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getSocialLinks(),
  ]);
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${profile.firstName} ${profile.lastName}`,
    jobTitle: profile.headline,
    url: SITE_URL,
    sameAs: socials
      .map(({ href }) => href)
      .filter((href) => href.startsWith("http")),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ViewTransition enter="page-enter" exit="page-exit" default="none">
        <div>
          <SectionNav name={profile.firstName} photo={profile.image} />
          <main className="flex flex-col gap-[2.375rem] pb-[2.375rem] pt-6 md:gap-[5.25rem] md:pb-[5.25rem] md:pt-16">
            <Header profile={profile} socials={socials} />
            <Projects projects={projects} />
            <Experience jobs={jobs} />
            <Skills skills={profile.skills ?? []} projects={projects} />
          </main>
          <Footer location={profile.location} socials={socials} />
        </div>
      </ViewTransition>
    </>
  );
}
