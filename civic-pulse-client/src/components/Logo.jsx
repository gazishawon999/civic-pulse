import Link from "next/link";
import Image from "next/image";
import { SITE_NAME } from "@/lib/constants";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image
        src="/logo.svg"
        alt={SITE_NAME}
        width={40}
        height={40}
        priority
        className="h-10 w-10 rounded-2xl shadow-md"
      />
      <span
        className={`text-xl font-extrabold tracking-tight ${
          light ? "text-neutral-content" : ""
        }`}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}
