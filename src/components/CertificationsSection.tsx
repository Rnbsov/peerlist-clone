import type { Certification } from "@/types";

interface CertificationsSectionProps {
  certifications: Certification[];
}

export function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-sans font-semibold text-text-primary mb-4">
        Certifications
      </h2>

      <div className="flex flex-col gap-3">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="bg-white rounded-2xl border border-gray-200 p-4 flex items-start gap-3"
          >
            <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand/10 flex items-center justify-center">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00aa45"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Verified"
                role="img"
              >
                <title>Verified</title>
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>

            <div>
              <p className="text-sm font-sans font-semibold text-text-primary">
                {cert.name}
              </p>
              <p className="text-xs text-text-tertiary">{cert.issuer}</p>
              <p className="text-xs text-text-tertiary">
                Issued {cert.startDate} &bull;{" "}
                {cert.expiryDate ? cert.expiryDate : "No Expiry"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
