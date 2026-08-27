import { createFileRoute } from "@tanstack/react-router";
import { Process } from "@/components/site/Process";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/process")({ component: ProcessPage });

function ProcessPage() {
  return (
    <SiteLayout>
      <div className="pt-20">
        <Process />
      </div>
    </SiteLayout>
  );
}