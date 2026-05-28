import fs from "fs";
import path from "path";
import type { Cohort, Project } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

export function getCohorts(): Cohort[] {
  const raw = fs.readFileSync(path.join(DATA_DIR, "cohorts.json"), "utf-8");
  return JSON.parse(raw);
}

export function getProjects(): Project[] {
  const raw = fs.readFileSync(path.join(DATA_DIR, "projects.json"), "utf-8");
  return JSON.parse(raw);
}

export function getProjectsByCohort(cohortId: string): Project[] {
  return getProjects().filter((p) => p.cohortId === cohortId);
}

export function getCohortById(cohortId: string): Cohort | undefined {
  return getCohorts().find((c) => c.id === cohortId);
}

export function saveProject(project: Project): void {
  const projects = getProjects();
  projects.push(project);
  fs.writeFileSync(
    path.join(DATA_DIR, "projects.json"),
    JSON.stringify(projects, null, 2),
    "utf-8"
  );
}
