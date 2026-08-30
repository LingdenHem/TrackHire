import type Job from "../types/job";

type JobCardProps = {
  job: Job;
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{job.company}</h3>

          <p className="text-xs text-gray-500">{job.position}</p>

          <p className="mt-1 text-xs text-gray-400">
            {new Date(job.date_applied).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
