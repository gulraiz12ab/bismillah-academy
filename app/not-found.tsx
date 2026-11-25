import Link from "next/link";
import { PageHero } from "@/components/Blocks";

export default function NotFound() {
  return (
    <PageHero
      crumb="Not found"
      title="This page is not here"
      urdu="صفحہ موجود نہیں"
      lead="The address may have been typed incorrectly, or the page has moved."
    >
      <div className="btn-row">
        <Link href="/" className="btn btn-primary">
          Return to the home page
        </Link>
      </div>
    </PageHero>
  );
}
