import Image from "next/image";
import sample from "@/public/images/test-series-sample.jpg";

/** A real page from the Bismillah Test Series 2025-26, shown as a sheet of paper. */
export default function TestPaper() {
  return (
    <figure className="paper">
      <a
        className="paper-sheet"
        href="/images/test-series-sample.jpg"
        target="_blank"
        rel="noopener"
        aria-label="Open the sample test paper at full size"
      >
        <Image
          src={sample}
          alt="Page from the Bismillah Test Series 2025-26: Class 9 Biology, Chapter 1, version 2, 30 marks, 50 minutes, with questions in English and Urdu"
          sizes="(max-width: 980px) 90vw, 440px"
          placeholder="blur"
        />
      </a>
      <figcaption>
        <strong>A real page from this session.</strong> Class 9 Biology, Chapter 1, version 2.
        Questions in English and Urdu. Tap to open it full size.
      </figcaption>
    </figure>
  );
}
