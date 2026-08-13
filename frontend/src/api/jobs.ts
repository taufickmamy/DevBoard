import api from './client';
import type { ContractType, Job, JobStatus, PaginatedJobs } from '../types';

export interface JobFilters {
  search?: string;
  contractType?: ContractType;
  location?: string;
  tags?: string;
  page?: number;
  limit?: number;
}

export interface CreateJobPayload {
  title: string;
  description: string;
  company: string;
  location: string;
  contractType: ContractType;
  tags: string[];
}

export const jobsApi = {
  async list(filters: JobFilters = {}): Promise<PaginatedJobs> {
    const { data } = await api.get<PaginatedJobs>('/jobs', { params: filters });
    return data;
  },

  async get(id: string): Promise<Job> {
    const { data } = await api.get<Job>(`/jobs/${id}`);
    return data;
  },

  async create(payload: CreateJobPayload): Promise<Job> {
    const { data } = await api.post<Job>('/jobs', payload);
    return data;
  },

  async mine(): Promise<Job[]> {
    const { data } = await api.get<Job[]>('/jobs/mine');
    return data;
  },

  async updateStatus(id: string, status: JobStatus): Promise<Job> {
    const { data } = await api.patch<Job>(`/jobs/${id}/status`, { status });
    return data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/jobs/${id}`);
  },
};
