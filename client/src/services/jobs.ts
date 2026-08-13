import axios from "axios";
import type Job from "../types/job";

const API_URL = import.meta.env.VITE_API_URL;

export const getJobs = async (): Promise<Job[]> => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/api/jobs`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const createJob = async (
  job: Omit<Job, "id" | "user_id">,
): Promise<Job> => {
  const token = localStorage.getItem("token");

  const response = await axios.post(`${API_URL}/api/jobs`, job, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateJob = async (
  jobId: number,
  job: {
    company: string;
    position: string;
    status: string;
    jobType: string;
    dateApplied: string;
  },
): Promise<Job> => {
  const token = localStorage.getItem("token");

  const response = await axios.patch(`${API_URL}/api/jobs/${jobId}`, job, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.job;
};

export const deleteJob = async (jobId: number): Promise<void> => {
  const token = localStorage.getItem("token");

  await axios.delete(`${API_URL}/api/jobs/${jobId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
