import Image from "next/image";
import Link from "next/link";
import { PlayIcon } from "@/components/icons";

export function ProfileSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="flex flex-col items-center gap-4">
        <h3 className="font-sans text-xl font-semibold leading-7 text-text-primary text-center">
          Your most meaningful work profile!
        </h3>

        <div className="relative w-full max-w-[568px] rounded-2xl bg-white">
          <Image
            src="/images/sections/thumbnail-light.webp"
            alt="Peerlist profile showcase"
            width={1137}
            height={640}
            className="rounded-2xl object-cover"
          />

          <div className="absolute inset-0 flex items-center justify-center lg:hidden">
            <span className="block rounded bg-white/90 p-1 backdrop-blur-sm">
              <PlayIcon className="h-4 w-4" />
            </span>
          </div>
        </div>

        <Link
          href="/signup"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand"
        >
          Create Profile
        </Link>

        <p className="font-sans text-sm text-text-secondary text-center">
          Add your details, build your profile, and let your work speak for
          itself.
        </p>
      </div>
    </section>
  );
}
