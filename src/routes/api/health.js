import { createFileRoute } from "@tanstack/react-router";
import { hasDatabase } from "@/lib/db.server";

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () => {
        const env = globalThis.process?.env || {};
        return Response.json({
          ok: true,
          database: hasDatabase(),
          uploads: Boolean(env.BLOB_READ_WRITE_TOKEN),
          setupKey: Boolean(env.ADMIN_SETUP_KEY),
          email: Boolean(env.RESEND_API_KEY),
        });
      },
    },
  },
});
