import { ProfileHeader } from "@/components/ProfileHeader";
import { ProjectGrid } from "@/components/ProjectGrid";
import {
  derekProfile,
  derekProjects,
} from "@/data/derekgembus";

export default function ProfilePage() {
  return (
    <>
      <ProfileHeader profile={derekProfile} activeTab="work" />
      <div className="max-w-[700px] mx-auto px-6 pb-20">
        <ProjectGrid projects={derekProjects} />
      </div>
    </>
  );
}