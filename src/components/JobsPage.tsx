import type { JobListing } from "@/types";
import { jobListings } from "@/data/jobs";
import { cn } from "@/lib/utils";

function LocationBadge({ type }: { type: JobListing["locationType"] }) {
  const config = {
    remote: {
      label: "Remote",
      className: "bg-green-50 text-green-700",
      dot: "bg-green-500",
    },
    hybrid: {
      label: "Hybrid",
      className: "bg-amber-50 text-amber-700",
      dot: "bg-amber-500",
    },
    "in-office": {
      label: "In-office",
      className: "bg-blue-50 text-blue-700",
      dot: "bg-blue-500",
    },
  }[type];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full",
        config.className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}

function JobCard({ job }: { job: JobListing }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-sans font-semibold text-text-primary">
            {job.title} at {job.company}
          </p>
          <p className="text-xs text-text-tertiary mt-1">{job.timeAgo}</p>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <LocationBadge type={job.locationType} />
            {job.location && (
              <span className="text-xs text-text-tertiary">{job.location}</span>
            )}
            {job.experience && (
              <span className="text-xs text-text-tertiary">
                {job.experience}
              </span>
            )}
          </div>
        </div>
        {job.hasPeerlistApply && (
          <button className="bg-brand text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-brand-dark transition shrink-0">
            Apply
          </button>
        )}
      </div>
    </div>
  );
}

function AdCard({ job }: { job: JobListing }) {
  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
      <p className="text-xs text-text-tertiary">Sponsored · Peerlist Ads</p>
      <p className="text-sm text-text-secondary mt-2">{job.adDescription}</p>
      <p className="text-sm text-text-secondary mt-1">
        <span className="font-semibold text-text-primary">
          {job.adSponsor}
        </span>{" "}
        | {job.adDescription?.split(".")[0]}.
      </p>
      <a
        href="#"
        className="text-brand text-sm font-semibold mt-2 inline-flex items-center gap-1 hover:underline"
      >
        Learn more →
      </a>
    </div>
  );
}

export function JobsPage() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-sans font-semibold text-text-primary">
          All Jobs
        </h1>
        <a
          href="#"
          className="text-sm font-semibold text-brand inline-flex items-center gap-1 hover:underline"
        >
          AI Job Search →
        </a>
      </div>
      <div className="flex flex-col gap-3 mt-6">
        {jobListings.map((job) =>
          job.isAd ? <AdCard key={job.id} job={job} /> : <JobCard key={job.id} job={job} />,
        )}
      </div>
    </div>
  );
}
