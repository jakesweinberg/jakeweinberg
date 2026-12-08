import type { Metadata } from "next";
import AboutView from "@/components/AboutView";

// Old address for the About page; kept so existing links still work.
export const metadata: Metadata = { title: "About", alternates: { canonical: "/about/" } };

export default function Info() {
  return <AboutView />;
}
