import axios from "axios";
import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;
import type Job from "../types/job";

interface JobFormProps {
  onSuccess: () => void;
  onClose?: () => void;
  job?: Job;
}

function AddJob({ onSuccess, job, onClose }: JobFormProps) {
  const [company, setCompany] = useState(job?.company ?? "");
  const [position, setPosition] = useState(job?.position ?? "");
  const [status, setStatus] = useState(job?.status ?? "Applied");
  const [jobType, setJobType] = useState(job?.job_type ?? "Full-time");
  const [dateApplied, setDateApplied] = useState(job?.date_applied ?? "");
  const [isFormOpen, setIsFormOpen] = useState(!!job);

  const openForm = () => {
    setIsFormOpen(true);
    setCompany("");
    setPosition("");
    setJobType("");
    setStatus("");
    setDateApplied("");
  };

  const closeForm = () => {
    setCompany("");
    setPosition("");
    setJobType("");
    setStatus("");
    setDateApplied("");
    setIsFormOpen(false);
    onClose?.();
  };
  const token = localStorage.getItem("token");
  const addJobFunc = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (job) {
        await axios.patch(
          `${API_URL}/api/jobs/${job.id}`,
          {
            company,
            position,
            status,
            jobType,
            dateApplied,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      } else {
        await axios.post(
          `${API_URL}/api/jobs`,
          {
            company,
            position,
            status,
            jobType,
            dateApplied,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }

      setIsFormOpen(false);
      onSuccess();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      {!job && (
        <button
          onClick={openForm}
          className="rounded-lg bg-[#4D2B8C] px-5 py-3 font-medium text-white transition hover:opacity-90"
        >
          + Add Job
        </button>
      )}

      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setIsFormOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {" "}
                {job ? "Edit Job" : "Add New Job"}
              </h2>

              <button
                type="button"
                onClick={closeForm}
                className="text-2xl text-gray-500 transition hover:text-gray-900"
              >
                ×
              </button>
            </div>

            <form onSubmit={addJobFunc} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Company
                </label>

                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Google"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#4D2B8C] focus:ring-2 focus:ring-[#4D2B8C]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Position
                </label>

                <input
                  type="text"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  placeholder="e.g. Frontend Developer"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#4D2B8C] focus:ring-2 focus:ring-[#4D2B8C]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Status
                </label>

                <select
                  value={status}
                  required
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#4D2B8C] focus:ring-2 focus:ring-[#4D2B8C]/20"
                >
                  <option value="">Select one</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Job Type
                </label>

                <select
                  value={jobType}
                  required
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#4D2B8C] focus:ring-2 focus:ring-[#4D2B8C]/20"
                >
                  <option value="">Select one</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Date Applied
                </label>

                <input
                  type="date"
                  value={dateApplied}
                  onChange={(e) => setDateApplied(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#4D2B8C] focus:ring-2 focus:ring-[#4D2B8C]/20"
                />
              </div>

              <div className="flex gap-4 pt-3">
                <button
                  type="button"
                  onClick={closeForm}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#4D2B8C] px-4 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  {job ? "Save Changes" : "Add Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddJob;
