// lib/api/candidates.ts

import { mockCandidates, Candidate, ExperienceLevel, JobType } from "@/data/mockCandidates";

const API_URL = 'http://localhost:3001/api';

export interface CandidateFilters {
  role?: string;
  skill?: string;
  skills?: string[]; // alternative for multiple skills
  country?: string;
  city?: string;
  experienceLevel?: ExperienceLevel;
  jobType?: JobType;
}

/**
 * Simple text match helper (case-insensitive, partial).
 */
function includesIgnoreCase(haystack: string, needle: string): boolean {
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

/**
 * Filters candidates locally using mock data.
 * Later, this implementation can be replaced with a real API call
 * without changing the rest of the UI.
 */
export async function fetchCandidates(filters: CandidateFilters = {}): Promise<Candidate[]> {
  const { role, skill, skills, country, city, experienceLevel, jobType } = filters;

  let results = [...mockCandidates];

  if (role && role.trim()) {
    results = results.filter((c) =>
      includesIgnoreCase(c.primaryRole, role)
    );
  }

  if (country && country.trim()) {
    results = results.filter((c) =>
      includesIgnoreCase(c.country, country)
    );
  }

  if (city && city.trim()) {
    results = results.filter((c) =>
      includesIgnoreCase(c.city, city)
    );
  }

  if (experienceLevel) {
    results = results.filter((c) => c.experienceLevel === experienceLevel);
  }

  if (jobType) {
    results = results.filter((c) => c.jobTypes.includes(jobType));
  }

  // Single skill filter
  if (skill && skill.trim()) {
    results = results.filter((c) =>
      c.skills.some((s) => includesIgnoreCase(s.name, skill))
    );
  }

  // Multiple skills filter (all must be present)
  if (skills && skills.length > 0) {
    results = results.filter((c) =>
      skills.every((sk) =>
        c.skills.some((s) => includesIgnoreCase(s.name, sk))
      )
    );
  }

  // Simulate async (e.g., for loading states in UI)
  await new Promise((resolve) => setTimeout(resolve, 150));

  return results;
}

/**
 * Fetch a single candidate by ID from MongoDB
 */
export async function fetchCandidateById(id: string): Promise<Candidate | null> {
  try {
    const response = await fetch(`${API_URL}/candidates/${id}`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data.candidate;
  } catch (error) {
    console.error('Error fetching candidate:', error);
    return null;
  }
}

/**
 * Get candidate profile by email (authenticated user)
 */
export async function fetchCandidateByEmail(email: string): Promise<Candidate | null> {
  try {
    const response = await fetch(`${API_URL}/candidates?email=${encodeURIComponent(email)}`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    const candidates = data.candidates || [];
    return candidates.length > 0 ? candidates[0] : null;
  } catch (error) {
    console.error('Error fetching candidate by email:', error);
    return null;
  }
}

/**
 * Create a new candidate profile in MongoDB
 */
export async function createCandidate(candidateData: Omit<Candidate, "id">): Promise<Candidate> {
  try {
    console.log('Calling API to create candidate...');
    console.log('API URL:', `${API_URL}/candidates`);
    
    const response = await fetch(`${API_URL}/candidates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Important: sends auth cookie
      body: JSON.stringify(candidateData),
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error('API error response:', error);
      throw new Error(error.error || 'Failed to create candidate');
    }

    const data = await response.json();
    console.log('Candidate created successfully:', data);
    return data.candidate;
  } catch (error) {
    console.error('Error creating candidate:', error);
    throw error;
  }
}

/**
 * Update an existing candidate profile in MongoDB
 */
export async function updateCandidate(id: string, candidateData: Partial<Candidate>): Promise<Candidate> {
  try {
    console.log('Calling API to update candidate...');
    console.log('API URL:', `${API_URL}/candidates/${id}`);
    console.log('Candidate data payload:', candidateData);
    
    const response = await fetch(`${API_URL}/candidates/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(candidateData),
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error response (text):', errorText);
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { error: errorText };
      }
      throw new Error(errorData.error || `Failed to update candidate (${response.status})`);
    }

    const responseText = await response.text();
    console.log('Response text:', responseText);
    
    let data;
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error('Invalid JSON response from server');
    }
    
    console.log('Candidate updated successfully:', data);
    return data.candidate;
  } catch (error) {
    console.error('Error updating candidate:', error);
    throw error;
  }
}
