import { createFileRoute } from "@tanstack/react-router";
import AdminHeader from "@/components/admin/AdminHeader";
import BrandingEditor from "@/components/admin/BrandingEditor";
import SiteTextEditor from "@/components/admin/SiteTextEditor";
import AccessCodeSettings from "@/components/admin/AccessCodeSettings";

export const Route = createFileRoute("/_authed/admin/settings")({ component: AdminSettings });

function AdminSettings() {
  return (
    <div>
      <AdminHeader
        title="Settings"
        description="Your logo, website text and contact details, and the access code that protects this panel."
      />
      <div className="space-y-4">
        <BrandingEditor />
        <SiteTextEditor />
        <AccessCodeSettings />
      </div>
    </div>
  );
}
