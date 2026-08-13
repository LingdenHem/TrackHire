import { useState } from "react";
import AddJob from "../components/AddJob";
import JobList from "../components/JobList";
import JobSummary from "../components/JobSummary";

function Jobs() {
  const [refresh, setRefresh] = useState(0);

  const handleJobAdded = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <main className="font-inter m-10 space-y-10 ">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1>
          <p>Track all your job applications in one place.</p>
        </div>
        <AddJob onJobAdded={handleJobAdded} />
      </div>
      <JobSummary />
      <JobList refresh={refresh} />
    </main>
  );
}

export default Jobs;
