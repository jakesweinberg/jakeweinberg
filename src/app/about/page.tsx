import type { Metadata } from "next";
import AboutView from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "About Jake Weinberg: sports photographer and videographer in Summit, NJ. Experience with Citius Mag and athletic brands, education, skills and gear.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return <AboutView />;
}
