import { useEffect, useState } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
interface Job {
  id: number;
  company: string;
  position: string;
  status: string;
  job_type: string;
  date_applied: string;
}

interface JobListProps {
  refresh: number;
}
function JobList({ refresh }: JobListProps) {
  const [jobList, setJobList] = useState<Job[]>([]);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const jobsPerPage = 6;
  const lastJobIndex = currentPage * jobsPerPage;
  const firstJobIndex = lastJobIndex - jobsPerPage;
  const currentJobs = jobList.slice(firstJobIndex, lastJobIndex);

  const totalPages = Math.ceil(jobList.length / jobsPerPage);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/jobs`);
        console.log(response.data);
        setJobList(response.data);
      } catch (error) {
        console.error(error);
        setError("fetching data failed");
      }
    };
    getJobs();
  }, [refresh]);
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white">
      {error && <p className="p-4 text-sm text-red-500">{error}</p>}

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
                Next Step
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

                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700">—</div>
                </td>

                <td className="px-6 py-4">
                  <button
                    className="text-xl text-gray-400 hover:text-gray-700"
                    type="button"
                  >
                    ⋮
                  </button>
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
              {Math.min(lastJobIndex, jobList.length)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-700">{jobList.length}</span>{" "}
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
