import type { JSearchJob } from "../types/job";

export type RemoteFilter = "all" | "remote" | "on-site";

export interface JobSearchState {
  query: string;
  submittedQuery: string;
  location: string;
  employmentType: string;
  remote: RemoteFilter;
  jobs: JSearchJob[];
  page: number;
}

const storageKey = "jsearch-job-search-state";

export function getJobSearchState(): JobSearchState | null {
  try {
    const item = sessionStorage.getItem(storageKey);
    return item ? (JSON.parse(item) as JobSearchState) : null;
  } catch {
    return null;
  }
}

export function saveJobSearchState(state: JobSearchState) {
  sessionStorage.setItem(storageKey, JSON.stringify(state));
}
