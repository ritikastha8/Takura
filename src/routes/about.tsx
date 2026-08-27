import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Chairman } from "@/components/site/Chairman";
import { MissionVision } from "@/components/site/MissionVision";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <SiteLayout>
      <div className="pt-20">
        <About />
        <Chairman />
        <MissionVision />
      </div>
    </SiteLayout>
  );
}