import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/hire-talent")({ component: HireTalentPage });

function HireTalentPage() {
  return (
    <SiteLayout>
      <div className="pt-20">
        <Contact mode="hire" />
      </div>
    </SiteLayout>
  );
}