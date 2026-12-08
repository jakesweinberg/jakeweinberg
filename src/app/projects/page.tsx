import type { Metadata } from "next";
import ProjectList from "@/components/ProjectList";

export const metadata: Metadata = {
  title: "Work",
  description: "Sports, track and field and running photography and video projects by Jake Weinberg, for brands and media including Citius Mag.",
  alternates: { canonical: "/projects/" },
};

export default function Projects() {
  return (
    <div className="wrap page-top">
      <h1 className="mono index-label">Projects</h1>
      <ProjectList />
    </div>
  );
}
