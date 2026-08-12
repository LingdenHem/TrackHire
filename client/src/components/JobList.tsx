import { useEffect, useState } from "react";
import axios from "axios";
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
      {/* Error */}
      {error && <p className="p-4 text-sm text-red-500">{error}</p>}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {/* Header */}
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

          {/* Jobs */}
          <tbody>
            {jobList.map((job) => (
              <tr
                key={job.id}
                className="border-b border-gray-100 transition hover:bg-gray-50"
              >
                {/* Job Title */}
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-800">
                    {job.position}
                  </div>

                  <div className="text-xs text-gray-400">Engineering</div>
                </td>

                {/* Company */}
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-800">{job.company}</div>

                  <div className="text-xs text-gray-400">
                    {/* You don't have location in your database yet */}—
                  </div>
                </td>

                {/* Status */}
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

                {/* Job Type */}
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-600">
                    {job.job_type}
                  </span>
                </td>

                {/* Date */}
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(job.date_applied).toLocaleDateString()}
                </td>

                {/* Next Step */}
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700">—</div>
                </td>

                {/* Actions */}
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
      </div>
    </div>
  );
}

export default JobList;
