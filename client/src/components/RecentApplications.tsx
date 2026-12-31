import type Job from "../types/job";
import { Link } from "react-router";
type RecentAppProps = {
  jobs: Job[];
};

function RecentApplications({ jobs }: RecentAppProps) {
  const recentJobs = jobs.slice(0, 5);
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Recent Applications</h1>

        <Link
          to="/jobs"
          className="text-sm font-medium text-purple-600 hover:text-purple-700"
        >
          View all jobs →
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-gray-500">
                Job title
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-500">
                Company
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-500">
                Status
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-500">
                Job Type
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-500">
                Date applied
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {recentJobs.map((job) => (
              <tr key={job.id} className="transition-colors hover:bg-gray-50">
                <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                  {job.position}
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {job.company}
                </td>

                <td className="px-4 py-4">
                  <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                    {job.status}
                  </span>
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {job.job_type}
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {new Date(job.date_applied).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentApplications;
