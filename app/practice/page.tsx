import type { Metadata } from "next";
import { practices } from "@/lib/content";
import { EnquiriesBand, ForumsBand, H2, PageHero, Sectors, Wrap } from "@/components/ui";
import PracticeFilter from "@/components/PracticeFilter";

export const metadata: Metadata = {
  title: "Practice",
  description: practices.map((p) => p.name).join(", "),
};

export default function PracticePage() {
  return (
    <>
      <PageHero crumb="Practice" label="02 · Practice" title="What we do" />
      <section className="py-20 md:py-24">
        <Wrap>
          <H2>Practice areas &amp; background</H2>
          <PracticeFilter />
        </Wrap>
      </section>
      <ForumsBand id="forums" />
      <Sectors id="sectors" />
      <EnquiriesBand />
    </>
  );
}
