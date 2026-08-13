import { useState, useEffect, useRef } from "react";
import type Job from "../types/job";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
interface JobListProps {
  jobs: Job[];
  onJobDeleted: () => void;
  onEditJob: (job: Job) => void;
}
function JobList({ jobs, onJobDeleted, onEditJob }: JobListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const jobsPerPage = 6;
  const lastJobIndex = currentPage * jobsPerPage;
  const firstJobIndex = lastJobIndex - jobsPerPage;
  const currentJobs = jobs.slice(firstJobIndex, lastJobIndex);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenMenuId(null);
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const deleteJob = async (jobId: number) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/api/jobs/${jobId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error(error);
    }
    onJobDeleted();
  };

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500">
                Job Title
              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500">
                Company
              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500">
                Status
              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500">
                Job Type
              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500">
                Date Applied
              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {currentJobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-gray-100 transition hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-800">
                    {job.position}
                  </div>

                  <div className="text-xs text-gray-400">Engineering</div>
                </td>

                <td className="px-6 py-4">
                  <div className="font-medium text-gray-800">{job.company}</div>

                  <div className="text-xs text-gray-400"></div>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`
                      inline-flex rounded-full px-3 py-1 text-xs font-medium
                      ${
                        job.status === "Applied"
                          ? "bg-blue-100 text-blue-600"
                          : job.status === "Interview"
                            ? "bg-orange-100 text-orange-600"
                            : job.status === "Offer"
                              ? "bg-green-100 text-green-600"
                              : job.status === "Rejected"
                                ? "bg-red-100 text-red-600"
                                : "bg-gray-100 text-gray-600"
                      }
                    `}
                  >
                    {job.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-600">
                    {job.job_type}
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(job.date_applied).toLocaleDateString()}
                </td>

                <td
                  className="relative px-6 py-4"
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenuId(openMenuId === job.id ? null : job.id)
                    }
                    className="text-xl text-gray-400 hover:text-gray-700"
                  >
                    ⋮
                  </button>

                  {openMenuId === job.id && (
                    <div className="absolute right-6 top-12 z-10 w-32 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                      <button
                        onClick={() => onEditJob(job)}
                        type="button"
                        className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteJob(job.id)}
                        className="block w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-medium text-gray-700">
              {firstJobIndex + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium text-gray-700">
              {Math.min(lastJobIndex, jobs.length)}
            </span>{" "}
            of <span className="font-medium text-gray-700">{jobs.length}</span>{" "}
            jobs
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;

              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium ${
                    currentPage === pageNumber
                      ? "bg-[#4D2B8C] text-white"
                      : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobList;
