import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="surface-light py-24 outline-none">
      <Container>
        <h1 className="font-display text-5xl">Not found</h1>
        <p className="mt-4 text-muted-cream">This page does not exist.</p>
        <Link href="/#pieces" className="mt-8 inline-flex min-h-11 items-center font-medium underline underline-offset-4">
          See all pieces
        </Link>
      </Container>
    </main>
  );
}
