import activitiesData from "@/content/activities.json";
import membersData from "@/content/members.json";
import objectivesData from "@/content/objectives.json";
import programsData from "@/content/programs.json";
import siteStatsData from "@/content/site-stats.json";
import type {
  Activity,
  Member,
  ObjectiveGroup,
  Program,
  ProgramSlug,
  SiteStat,
} from "@/lib/types";

const activities = activitiesData as Activity[];
const programs = programsData as Program[];
const siteStats = siteStatsData as SiteStat[];
const objectives = objectivesData as ObjectiveGroup[];
const members = membersData as Member[];

export function getAllPrograms(): Program[] {
  return programs;
}

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export function getAllActivities(): Activity[] {
  return [...activities].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getActivityBySlug(slug: string): Activity | undefined {
  return activities.find((a) => a.slug === slug);
}

export function getActivitiesByProgram(program: ProgramSlug | string): Activity[] {
  return getAllActivities().filter((a) => a.program === program);
}

export function getFeaturedActivities(limit = 3): Activity[] {
  const featured = getAllActivities().filter((a) => a.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = getAllActivities().filter((a) => !a.featured);
  return [...featured, ...rest].slice(0, limit);
}

export function getActivityYears(): string[] {
  const years = new Set(
    activities.map((a) => new Date(a.date).getFullYear().toString()),
  );
  return [...years].sort((a, b) => Number(b) - Number(a));
}

export function getSiteStats(): SiteStat[] {
  return siteStats;
}

export function getAllObjectives(): ObjectiveGroup[] {
  return objectives;
}

export function getAllMembers(): Member[] {
  return members;
}

export function formatActivityDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getProgramLabel(slug: ProgramSlug | string): string {
  return getProgramBySlug(slug)?.shortName ?? slug;
}
