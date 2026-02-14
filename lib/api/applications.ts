export interface JobApplication {
  _id: string;
  candidateEmail: string;
  jobRequestId: string;
  companyName: string;
  companyLogo?: string;
  recruiterName: string;
  jobTitle: string;
  location: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary?: string;
  description: string;
  requiredSkills: string[];
  status: 'interested' | 'applied' | 'not-interested' | 'accepted' | 'rejected';
  appliedDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateApplicationData {
  jobRequestId: string;
  companyName: string;
  companyLogo?: string;
  recruiterName: string;
  jobTitle: string;
  location: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary?: string;
  description: string;
  requiredSkills: string[];
  status?: 'interested' | 'applied';
}

const API_BASE_URL = '/api/applications';

export async function fetchApplications(): Promise<JobApplication[]> {
  const response = await fetch(API_BASE_URL, {
    method: 'GET',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch applications');
  }

  const data = await response.json();
  return data.applications;
}

export async function createApplication(applicationData: CreateApplicationData): Promise<JobApplication> {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(applicationData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create application');
  }

  const data = await response.json();
  return data.application;
}

export async function updateApplicationStatus(
  applicationId: string,
  status: 'interested' | 'applied' | 'not-interested' | 'accepted' | 'rejected'
): Promise<JobApplication> {
  const response = await fetch(`${API_BASE_URL}/${applicationId}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error('Failed to update application');
  }

  const data = await response.json();
  return data.application;
}

export async function deleteApplication(applicationId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/${applicationId}`, {
    method: 'DELETE',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to delete application');
  }
}
