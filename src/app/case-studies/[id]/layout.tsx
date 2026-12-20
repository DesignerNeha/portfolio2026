import CaseStudyToc from "@/components/case-studies/CaseStudyToc";

/** Every case study gets the vertical section tabs on the left. */
export default function CaseStudyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CaseStudyToc />
    </>
  );
}
