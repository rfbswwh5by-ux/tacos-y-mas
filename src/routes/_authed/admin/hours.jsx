import { createFileRoute } from "@tanstack/react-router";
import AdminHeader from "@/components/admin/AdminHeader";
import HoursEditor from "@/components/admin/HoursEditor";

export const Route = createFileRoute("/_authed/admin/hours")({ component: AdminHours });

function AdminHours() {
  return (
    <div>
      <AdminHeader
        title="Hours & closures"
        description="Keep the website hours accurate. The open/closed badge reads from here."
      />
      <HoursEditor />
    </div>
  );
}