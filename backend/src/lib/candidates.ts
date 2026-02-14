// Candidate data management
// TODO: switch to MongoDB for persistence

export interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export type ExperienceLevel = 'Junior' | 'Mid-level' | 'Senior' | 'Lead' | 'Principal';
export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Freelance' | 'Remote';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  primaryRole: string;
  experienceLevel: ExperienceLevel;
  yearsOfExperience: number;
  country: string;
  city: string;
  jobTypes: JobType[];
  skills: Skill[];
  bio: string;
  portfolio?: string;
  github?: string;
  linkedin?: string;
  expectedSalary?: string;
  availability: string;
}

export interface CandidateFilters {
  role?: string;
  skill?: string;
  skills?: string[];
  country?: string;
  city?: string;
  experienceLevel?: ExperienceLevel;
  jobType?: JobType;
}

// using in-memory for now - will lose data on restart
let candidates: Candidate[] = [];

function includesIgnoreCase(haystack: string, needle: string): boolean {
  return haystack.toLowerCase().includes(needle.toLowerCase());
  // could also use: new RegExp(needle, 'i').test(haystack)
}

export async function fetchCandidates(filters: CandidateFilters = {}): Promise<Candidate[]> {
  const { role, skill, skills, country, city, experienceLevel, jobType } = filters;
  let results = [...candidates];

  if (role?.trim()) {
    results = results.filter((c) => includesIgnoreCase(c.primaryRole, role));
  }
  if (country?.trim()) {
    results = results.filter((c) => includesIgnoreCase(c.country, country));
  }
  if (city?.trim()) {
    results = results.filter((c) => includesIgnoreCase(c.city, city));
  }
  if (experienceLevel) {
    results = results.filter((c) => c.experienceLevel === experienceLevel);
  }
  if (jobType) {
    results = results.filter((c) => c.jobTypes.includes(jobType));
  }
  if (skill?.trim()) {
    results = results.filter((c) =>
      c.skills.some((s) => includesIgnoreCase(s.name, skill))
    );
  }
  if (skills && skills.length > 0) {
    results = results.filter((c) =>
      skills.every((sk) => c.skills.some((s) => includesIgnoreCase(s.name, sk)))
    );
  }

  return results;
}

export async function fetchCandidateById(id: string): Promise<Candidate | null> {
  return candidates.find((c) => c.id === id) || null;
}

export async function createCandidate(candidateData: Omit<Candidate, 'id'>): Promise<Candidate> {
  const id = `cand_${Date.now()}`; // simple ID generation
  const newCandidate: Candidate = { ...candidateData, id };
  candidates.push(newCandidate);
  return newCandidate;
}

export async function updateCandidate(
  id: string,
  updates: Partial<Omit<Candidate, 'id'>>
): Promise<Candidate | null> {
  const index = candidates.findIndex((c) => c.id === id);
  if (index === -1) return null;
  candidates[index] = { ...candidates[index], ...updates };
  return candidates[index];
}

export async function deleteCandidate(id: string): Promise<boolean> {
  const index = candidates.findIndex((c) => c.id === id);
  if (index === -1) return false;
  candidates.splice(index, 1);
  return true;
}
