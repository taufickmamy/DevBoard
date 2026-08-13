import api from './client';
import type { Application, ApplicationStatus } from '../types';

export const applicationsApi = {
  async create(jobId: string, resume: File, coverLetter?: File): Promise<Application> {
    const formData = new FormData();
    formData.append('jobId', jobId);
    formData.append('resume', resume);
    if (coverLetter) formData.append('coverLetter', coverLetter);

    const { data } = await api.post<Application>('/applications', formData);
    return data;
  },

  async my(): Promise<Application[]> {
    const { data } = await api.get<Application[]>('/applications/me');
    return data;
  },

  async recruiter(): Promise<Application[]> {
    const { data } = await api.get<Application[]>('/applications/recruiter');
    return data;
  },

  async updateStatus(id: string, status: ApplicationStatus): Promise<Application> {
    const { data } = await api.patch<Application>(`/applications/${id}/status`, { status });
    return data;
  },
};
