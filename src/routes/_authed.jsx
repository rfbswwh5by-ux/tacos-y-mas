import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AdminGate } from "@/components/admin/AdminGate";
import { AdminProvider } from "@/lib/AdminContext";

export const Route = createFileRoute("/_authed")({
  ssr: false,
  component: AuthedLayout,
});

function AuthedLayout() {
  return (
    <AdminProvider>
      <AdminGate>
        <Outlet />
      </AdminGate>
    </AdminProvider>
  );
}
