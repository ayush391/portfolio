import {
  PROJECT_LOGO,
  PROJECT_PART,
  ProjectPart,
  ProjectSurface,
} from "@/app/components/project-parts";
import SanityImage from "@/app/components/sanity-image";
import { getProjects } from "@/sanity/lib/queries";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProjects()).find((project) => project.slug === slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.summary,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
  };
}

/** The browser's own bars take the page's colour on phones. */
export async function generateViewport({
  params,
}: ProjectPageProps): Promise<Viewport> {
  const { slug } = await params;
  const project = (await getProjects()).find((project) => project.slug === slug);
  return { themeColor: project?.background ?? undefined };
}

const LINK =
  "flex w-fit items-center gap-2 rounded-lg font-bold active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      {/* Overscroll and the area beside a notch show the html background. */}
      <style>{`html{background:${project.background}}`}</style>
      {/* Opens out of this project's card on the home page, and closes back into it. */}
      <ProjectSurface project={project} on="page">
        <main
          className="flex min-h-screen flex-col"
          style={{ background: project.background, color: project.foreground }}
        >
          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-5 pb-8 pt-6 md:gap-12 md:px-10 md:py-12">
            <Link href="/" className={`${LINK} -my-2.5 py-2.5 hover:underline`}>
              <FaArrowLeft aria-hidden />
              All projects
            </Link>

            <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-[5fr_6fr] lg:gap-14">
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <ProjectPart slug={project.slug} part="title">
                      <h1
                        className={`${PROJECT_PART} font-display text-3xl leading-tight md:text-5xl`}
                      >
                        {project.title}
                      </h1>
                    </ProjectPart>
                    <ProjectPart slug={project.slug} part="detail">
                      <p className={`${PROJECT_PART} mt-3 text-lg font-bold`}>
                        {project.role}
                      </p>
                    </ProjectPart>
                  </div>
                  {project.logo && (
                    <ProjectPart slug={project.slug} part="logo">
                      <div className={`${PROJECT_PART} ${PROJECT_LOGO}`}>
                        <SanityImage
                          image={project.logo}
                          alt=""
                          sizes="48px"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </ProjectPart>
                  )}
                </div>
                <p className="max-w-prose text-lg leading-relaxed">
                  {project.intro}
                </p>
                {project.externalLink && (
                  <a
                    href={project.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className={`${LINK} mt-1 !rounded-full px-5 py-2.5 transition-opacity hover:opacity-85`}
                    style={{
                      background: project.foreground,
                      color: project.background,
                    }}
                  >
                    {project.linkLabel}
                    <FaArrowRight aria-hidden />
                  </a>
                )}
              </div>
              <SanityImage
                image={project.banner}
                alt={`Screens from ${project.title}`}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                // The artwork has clear margins of its own, so on phones it runs edge to edge.
                className="-mx-5 h-auto w-[calc(100%+2.5rem)] max-w-none md:mx-0 md:w-full"
              />
            </div>

            <div className="grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-14">
              <section className="flex flex-col gap-4">
                <h2 className="font-display text-xl">What I built</h2>
                <ul className="ml-4 flex max-w-prose list-disc flex-col gap-2 leading-relaxed">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </section>
              <section className="flex flex-col gap-4">
                <h2 className="font-display text-xl">Built with</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-current px-3 py-1.5"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <Link
              href={`/projects/${next.slug}`}
              className={`${LINK} -mb-2.5 mt-auto self-end py-2.5 hover:underline`}
            >
              Next: {next.title}
              <FaArrowRight aria-hidden />
            </Link>
          </div>
        </main>
      </ProjectSurface>
    </>
  );
}
