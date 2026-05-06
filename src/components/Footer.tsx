import Image from "next/image";
import Link from "next/link";
import { PeerlistLogoMark } from "@/components/icons";

const mainPages = [
  { label: "Scroll", href: "/scroll" },
  { label: "Startup Jobs", href: "/jobs" },
  { label: "Peerlist Launchpad", href: "/launchpad" },
  { label: "Search People", href: "/search" },
  { label: "Peerlist Blog", href: "/blog" },
  { label: "Advertise", href: "/ads" },
];

const tools = [
  { label: "Job Hunt AI", href: "/job-hunt-ai" },
  { label: "GitHub Recap", href: "/github-recap" },
  { label: "Layoffs Tracker", href: "/layoffs" },
  { label: "Peerlist README Badge", href: "/readme-badge" },
  { label: "Internshipp", href: "/internshipp" },
  { label: "Resume Builder", href: "/resume-builder" },
  { label: "Brand Kit", href: "/brand-kit" },
];

const legal = [
  { label: "Help", href: "/help" },
  { label: "Privacy", href: "/privacy" },
  { label: "Code of Conduct", href: "/code-of-conduct" },
  { label: "TnC", href: "/terms" },
];

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-gray-100">{heading}</p>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-normal text-gray-400 transition-colors hover:underline hover:text-gray-300"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0d0d0d] px-6 py-16 pb-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col-reverse justify-between gap-6 md:flex-row">
          <div className="flex flex-col justify-between">
            <Image
              src="/images/footer/peerlist-full-name-logo.png"
              alt="Peerlist"
              width={2234}
              height={480}
              className="mx-auto w-48 opacity-10 transition-opacity duration-500 hover:opacity-100 md:mx-0"
            />
            <div className="flex items-center justify-center gap-1 md:justify-start">
              <PeerlistLogoMark className="h-4 w-4" />
              <p className="text-xs font-normal text-gray-500">
                © 2026 Peerlist Inc.
              </p>
            </div>
          </div>
          <div className="flex flex-row justify-between gap-6 sm:w-auto sm:justify-end">
            <FooterColumn heading="Main Pages" links={mainPages} />
            <FooterColumn heading="Tools" links={tools} />
            <FooterColumn heading="Legal" links={legal} />
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <a
          href="/download"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0d0d0d] px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10 transition-colors hover:bg-[#1a1a1a]"
        >
          Download the app!
        </a>
      </div>
    </footer>
  );
}