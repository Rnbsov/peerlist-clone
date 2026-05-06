import { ProfileHeader } from "@/components/ProfileHeader";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationSection } from "@/components/EducationSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import {
  derekProfile,
  derekExperience,
  derekEducation,
  derekCertifications,
} from "@/data/derekgembus";

export default function ResumePage() {
  return (
    <>
      <ProfileHeader profile={derekProfile} activeTab="resume" />
      <div className="max-w-[700px] mx-auto px-6 pb-20">
        <ExperienceTimeline experiences={derekExperience} />
        <EducationSection education={derekEducation} />
        <CertificationsSection certifications={derekCertifications} />
      </div>
    </>
  );
}