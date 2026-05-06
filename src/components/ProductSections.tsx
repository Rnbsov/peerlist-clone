import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

interface ProductCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  ctaText: string;
  ctaHref: string;
}

function SectionDivider() {
  return (
    <div className="mx-auto my-0 w-20 border-2 border-gray-200 box-content" />
  );
}

function ProductCard({
  title,
  description,
  imageSrc,
  imageWidth,
  imageHeight,
  ctaText,
  ctaHref,
}: ProductCardProps) {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-6 py-12">
      <h3 className="font-sans text-xl font-semibold leading-7 text-text-primary text-center">
        {title}
      </h3>
      <p className="font-sans text-text-secondary max-w-[480px] text-center text-sm">
        {description}
      </p>
      <Image
        src={imageSrc}
        alt={title}
        width={imageWidth}
        height={imageHeight}
        className="w-full max-w-[568px] rounded-2xl object-cover bg-white"
        loading="eager"
      />
      <Link
        href={ctaHref}
        className="text-brand inline-flex items-center gap-1 text-sm font-semibold hover:underline"
      >
        {ctaText}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

const sections: ProductCardProps[] = [
  {
    title: "Working on a project?",
    description:
      "Launch your project on Peerlist and get early adopters, feedback, and visibility.",
    imageSrc: "/images/sections/project-light.webp",
    imageWidth: 1705,
    imageHeight: 1320,
    ctaText: "Learn more",
    ctaHref: "/launchpad",
  },
  {
    title: "Share your work!",
    description:
      "Share your projects, articles, and updates with a community of builders.",
    imageSrc: "/images/sections/scroll-light.webp",
    imageWidth: 1137,
    imageHeight: 520,
    ctaText: "Get started",
    ctaHref: "/scroll",
  },
  {
    title: "Looking for a job?",
    description:
      "Find startup jobs that match your skills and interests. Get referred by the community.",
    imageSrc: "/images/sections/job-hunt-light.webp",
    imageWidth: 1137,
    imageHeight: 800,
    ctaText: "Find jobs",
    ctaHref: "/jobs",
  },
];

export function ProductSections() {
  return (
    <div>
      {sections.map((section, index) => (
        <div key={section.ctaHref}>
          <ProductCard {...section} />
          {index < sections.length - 1 && <SectionDivider />}
        </div>
      ))}
    </div>
  );
}
