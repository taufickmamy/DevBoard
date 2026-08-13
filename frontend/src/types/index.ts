export type Role = 'CANDIDATE' | 'RECRUITER';
export type ContractType = 'CDI' | 'CDD' | 'STAGE' | 'FREELANCE';
export type ApplicationStatus = 'APPLIED' | 'INTERVIEW' | 'REJECTED' | 'ACCEPTED';
export type JobStatus = 'ACTIVE' | 'CLOSED';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatarUrl?: string | null;
  createdAt: string;
}

export interface Recruiter {
  id: string;
  name: string;
  email: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  location: string;
  contractType: ContractType;
  tags: string[];
  recruiterId: string;
  status: JobStatus;
  createdAt: string;
  recruiter?: Recruiter;
  _count?: { applications: number };
}

export interface PaginatedJobs {
  data: Job[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  status: ApplicationStatus;
  resumeUrl: string;
  coverLetterUrl?: string | null;
  appliedAt: string;
  job: Job;
  candidate?: Recruiter;
}

export const CONTRACT_LABELS: Record<ContractType, string> = {
  CDI: 'CDI',
  CDD: 'CDD',
  STAGE: 'Stage',
  FREELANCE: 'Freelance',
};
