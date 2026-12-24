import { defineQuery } from "groq";
import { client } from "./client";
import type {
  EXPERIENCE_QUERY_RESULT,
  PROFILE_QUERY_RESULT,
  PROJECTS_QUERY_RESULT,
  SOCIAL_LINKS_QUERY_RESULT,
} from "./sanity.types";

const PROFILE_QUERY = defineQuery(`*[_type == "profile"][0]{
  firstName,
  lastName,
  headline,
  bio,
  location,
  resumeUrl,
  "image": profileImage.asset->url,
  skills[]{ group, items }
}`);

const PROJECTS_QUERY = defineQuery(`*[
  _type == "project" && featured == true && defined(slug.current)
] | order(order asc){
  "slug": slug.current,
  title,
  "summary": shortDescription,
  role,
  "intro": description,
  highlights,
  tech,
  externalLink,
  linkLabel,
  "logo": logo.asset->{
    url,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  },
  "background": backgroundColor,
  "foreground": textColor,
  "cover": topImage.asset->{
    url,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  },
  "banner": bottomImage.asset->{
    url,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  }
}`);

const EXPERIENCE_QUERY = defineQuery(`*[_type == "experience"] | order(order asc){
  _id,
  role,
  "company": title,
  "href": orgLink,
  "period": duration,
  "points": descList,
  "logo": logo.asset->{
    url,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  }
}`);

const SOCIAL_LINKS_QUERY = defineQuery(`*[_type == "socialLinks"] | order(order asc){
  _id,
  "label": platform,
  "href": url
}`);

export type Profile = NonNullable<PROFILE_QUERY_RESULT>;
export type Project = PROJECTS_QUERY_RESULT[number];
export type Job = EXPERIENCE_QUERY_RESULT[number];
export type SocialLink = SOCIAL_LINKS_QUERY_RESULT[number];

/** Pages ask Sanity again at most this often, so edits show up within a minute. */
const options = { next: { revalidate: 60 } };

export async function getProfile(): Promise<Profile> {
  const profile = await client.fetch<PROFILE_QUERY_RESULT>(PROFILE_QUERY, {}, options);
  // Failing here keeps the last good page online instead of publishing an empty one.
  if (!profile) throw new Error("No published profile document in Sanity");
  return profile;
}

/** The pages put these in <style> elements, where other text could add rules of its own. */
const colour = (value: string, fallback: string) =>
  /^[#\w\s(),.%-]+$/.test(value) ? value : fallback;

export async function getProjects(): Promise<Project[]> {
  const projects = await client.fetch<PROJECTS_QUERY_RESULT>(PROJECTS_QUERY, {}, options);
  return projects.map((project) => ({
    ...project,
    background: colour(project.background, "#ffffff"),
    foreground: colour(project.foreground, "#000000"),
  }));
}

export const getExperience = () => client.fetch<EXPERIENCE_QUERY_RESULT>(EXPERIENCE_QUERY, {}, options);

export const getSocialLinks = () =>
  client.fetch<SOCIAL_LINKS_QUERY_RESULT>(SOCIAL_LINKS_QUERY, {}, options);
