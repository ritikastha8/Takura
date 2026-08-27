import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  return (
    <SiteLayout>
      <div className="pt-20">
        <Contact />
      </div>
    </SiteLayout>
  );
}