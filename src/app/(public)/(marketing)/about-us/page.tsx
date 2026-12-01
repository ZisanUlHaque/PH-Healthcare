import type { Metadata } from "next";
import AboutUsView from "@/components/modules/about/AboutUsView";

export const metadata: Metadata = {
  title: "About Us | PH Healthcare",
  description:
    "Learn about PH Healthcare's mission, verified medical specialist network, and modern telehealth care model.",
};

export default function AboutUsPage() {
  return <AboutUsView />;
}
