import { createFileRoute } from "@tanstack/react-router";
import { Clients } from "@/components/site/Clients";
import { SisterConcerns } from "@/components/site/SisterConcerns";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/clients")({ component: ClientsPage });

function ClientsPage() {
  return (
    <SiteLayout>
      <div className="pt-20">
        <Clients />
        <SisterConcerns />
      </div>
    </SiteLayout>
  );
}