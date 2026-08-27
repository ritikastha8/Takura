import { createFileRoute } from "@tanstack/react-router";
import { WhatWeDo } from "@/components/site/WhatWeDo";
import { Categories } from "@/components/site/Categories";
import { Certification } from "@/components/site/Certification";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/services")({ component: ServicesPage });

function ServicesPage() {
  return (
    <SiteLayout>
      <div className="pt-20">
        <WhatWeDo />
        <Categories />
        <Certification />
      </div>
    </SiteLayout>
  );
}