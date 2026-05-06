import { JobsPage } from "@/components/JobsPage";

export const metadata = {
  title: "Jobs — Peerlist",
  description: "Find startup jobs that match your skills and interests.",
};

export default function JobsRoute() {
  return <JobsPage />;
}