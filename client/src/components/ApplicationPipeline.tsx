import type Job from "../types/job";
import JobCard from "./JobCard";
type AppPipelineProps = {
  jobs: Job[];
};
function ApplicationPipeline({ jobs }: AppPipelineProps) {
  const columns = [
    {
      title: "Applied",
      className: "bg-blue-50",
    },
    {
      title: "Interview",
      className: "bg-orange-50",
    },
    {
      title: "Offer",
      className: "bg-green-50",
    },
    {
      title: "Rejected",
      className: "bg-red-50",
    },
  ];
  console.log(jobs);
  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">Application Pipeline</h1>

      <div className="grid grid-cols-4 gap-3">
        {columns.map((column) => {
          const columnJobs = jobs.filter((job) => job.status === column.title);
          return (
            <div
              className={`rounded-lg p-3 ${column.className}`}
              key={column.title}
            >
              <h2>
                {column.title} ({columnJobs.length})
              </h2>
              <div className="space-y-2">
                {columnJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ApplicationPipeline;
