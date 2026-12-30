import { createFileRoute, Outlet } from "@tanstack/react-router";
import AdminNav from "@/components/admin/AdminNav";

export const Route = createFileRoute("/_authed/admin")({
  head: () => ({
    meta: [
      { title: "Owner panel | Tacos Y Mas" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-cream lg:flex-row">
      <AdminNav />
      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-8 sm:pt-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
