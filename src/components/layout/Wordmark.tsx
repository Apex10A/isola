import Link from "next/link";
import { brand } from "@/config/brand";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${brand.name}, home`} className={`font-display text-[1.75rem] leading-none tracking-[0.22em] ${className}`}>
      {brand.name}
    </Link>
  );
}
