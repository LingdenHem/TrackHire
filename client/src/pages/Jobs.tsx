import { useState, useEffect } from "react";
import axios from "axios";
import AddJob from "../components/AddJob";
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
    job.position.toLowerCase().includes(search.toLowerCase()),
  );
  const handleJobAdded = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <main className="m-10 space-y-10 ">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1>
          <p>Track all your job applications in one place.</p>
        </div>
        <SearchBar search={search} setSearch={setSearch} />
        <AddJob onJobAdded={handleJobAdded} />
      </div>

      <JobSummary jobs={filteredJobs} />
      <JobList jobs={filteredJobs} />
    </main>
  );
}

export default Jobs;
