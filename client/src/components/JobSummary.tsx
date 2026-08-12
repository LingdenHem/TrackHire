import {
  BriefcaseBusiness,
  Send,
  Clock,
  CircleCheck,
  CircleX,
} from "lucide-react";

const jobStats = [
  {
    title: "Total jobs",
    value: "12",
    description: "All application",
    icon: BriefcaseBusiness,
  },
  {
    title: "Applied",
    value: "8",
    description: "Application sent",
    icon: Send,
  },
  {
    title: "Interview",
    value: "3",
    description: "In interview",
    icon: Clock,
  },
  {
    title: "Offer",
    value: "1",
    description: "Offer received",
    icon: CircleCheck,
  },
  {
    title: "Rejected",
    value: "2",
    description: "Not moving forward",
    icon: CircleX,
  },
];
function JobSummary() {
  return (
    <div className="grid grid-cols-5 gap-4">
      {jobStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                <Icon size={20} />
              </div>

              <div className="flex flex-col">
                <h2 className="text-sm font-medium text-gray-500">
                  {stat.title}
                </h2>

                <span className="mt-1 text-2xl font-bold text-gray-900">
                  {stat.value}
                </span>

                <span className="mt-1 text-xs text-gray-400">
                  {stat.description}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default JobSummary;
