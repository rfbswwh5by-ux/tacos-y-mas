import { createFileRoute } from "@tanstack/react-router";
import AdminHeader from "@/components/admin/AdminHeader";
import InquiryManager from "@/components/admin/InquiryManager";

export const Route = createFileRoute("/_authed/admin/inquiries")({ component: AdminInquiries });

function AdminInquiries() {
  return (
    <div>
      <AdminHeader
        title="Catering inquiries"
        description="Every quote request from the website lands here. Call or email them, then mark it contacted."
      />
      <InquiryManager />
    </div>
  );
}