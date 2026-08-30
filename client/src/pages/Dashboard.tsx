import { useEffect, useState } from "react";
import { FaceGrinning } from "lucide-react";
import JobForm from "../components/JobForm";
import JobSummary from "../components/JobSummary";
import type Job from "../types/job";
import { getJobs } from "../services/jobs";
import RecentApplications from "../components/RecentApplications";
import ApplicationPipeline from "../components/ApplicationPipeline";
export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [jobs, setJobs] = useState<Job[]>([]);

  const fetchJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleJobAdded = () => {
    fetchJobs();
  };
  return (
    <main>
      <div className="m-10 space-y-10 ">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-900">
              Welcome,{user?.name}
              <FaceGrinning className="text-purple-500" />
            </h1>
            <span className="text-sm text-gray-500">
              Here is an overview of your job search
            </span>
          </div>

          <JobForm onSuccess={handleJobAdded} />
        </div>
        <JobSummary jobs={jobs} />
        <RecentApplications jobs={jobs} />
        <ApplicationPipeline jobs={jobs} />
      </div>
    </main>
  );
}
