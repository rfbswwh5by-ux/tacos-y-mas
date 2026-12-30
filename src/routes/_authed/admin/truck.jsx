import { createFileRoute } from "@tanstack/react-router";
import AdminHeader from "@/components/admin/AdminHeader";
import TruckEventManager from "@/components/admin/TruckEventManager";

export const Route = createFileRoute("/_authed/admin/truck")({ component: AdminTruck });

function AdminTruck() {
  return (
    <div>
      <AdminHeader
        title="Food truck schedule"
        description="Public stops show on the catering page. Private bookings aren't listed here."
      />
      <TruckEventManager />
    </div>
  );
}