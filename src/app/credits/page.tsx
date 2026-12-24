import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { Container } from "@/components/ui/Container";
import photoData from "@/config/photo-data.json";

export const metadata: Metadata = { title: `Photo credits | ${brand.name}` };

type Credit = { title: string; author: string; license: string; url: string };
const licenceUrl: Record<string, string> = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
};

export default function CreditsPage() {
  // One entry per source photo, whichever crops of it the site uses.
  const credits = [
    ...new Map(Object.values(photoData as Record<string, { credit: Credit }>).map(({ credit }) => [credit.url || credit.title, credit])).values(),
  ];

  return (
    <main id="main" tabIndex={-1} className="surface-light py-16 outline-none md:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-5xl">Photo credits</h1>
        <p className="mt-5 leading-relaxed text-muted-cream">
          This concept uses stand-in photos. They are not ISOLA pieces and will be replaced with the brand&apos;s own
          photos. The hero portrait is AI-generated and shows no real person. The other photos come from Wikimedia
          Commons; they were cropped and resized for this page, and the crops are shared under the same licence as
          each original.
        </p>
        <ul className="mt-10 border-t border-ink/15">
          {credits.map((c) => (
            <li key={c.url || c.title} className="border-b border-ink/15 py-4 text-sm leading-relaxed">
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">
                  {c.title}
                </a>
              ) : (
                <span className="font-medium">{c.title}</span>
              )}{" "}
              by {c.author},{" "}
              {licenceUrl[c.license] ? (
                <a href={licenceUrl[c.license]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {c.license}
                </a>
              ) : (
                c.license
              )}
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-10 inline-flex min-h-11 items-center font-medium underline underline-offset-4">
          Back to the concept
        </Link>
      </Container>
    </main>
  );
}
