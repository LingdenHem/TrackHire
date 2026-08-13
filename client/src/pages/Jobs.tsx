import { useState, useEffect } from "react";
import axios from "axios";
import JobForm from "../components/JobForm";
import JobList from "../components/JobList";
import JobSummary from "../components/JobSummary";
import type Job from "../types/job";
import SearchBar from "../components/SearchBar";
const API_URL = import.meta.env.VITE_API_URL;

function Jobs() {
  const [refresh, setRefresh] = useState(0);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const token = localStorage.getItem("token");
  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/jobs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log(response.data);
        setJobs(response.data);
      } catch (error) {
        console.error(error);
        setError("fetching data failed");
      }
    };
    getJobs();
  }, [refresh]);

  const filteredJobs = jobs.filter((job) =>
    [job.company, job.position, job.job_type, job.status].some((value) =>
      value.toLowerCase().includes(search.toLowerCase()),
    ),
  );
  const handleJobChange = () => {
    setRefresh((prev) => prev + 1);
  };
  const handleJobDeleted = () => {
    setRefresh((prev) => prev + 1);
  };
  const handleEditJob = (job: Job) => {
    setEditingJob(job);
  };
  return (
    <main className="m-10 space-y-10 ">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1>
          <p>Track all your job applications in one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <SearchBar search={search} setSearch={setSearch} />
          <JobForm onSuccess={handleJobChange} />
        </div>
      </div>
      {editingJob && (
        <JobForm
          job={editingJob}
          onSuccess={() => {
            setEditingJob(null);
            handleJobChange();
          }}
          onClose={() => setEditingJob(null)}
        />
      )}

      {error && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">{error}</p>
      )}

      <JobSummary jobs={filteredJobs} />
      <JobList
        jobs={filteredJobs}
        onJobDeleted={handleJobDeleted}
        onEditJob={handleEditJob}
      />
    </main>
  );
}

export default Jobs;
