import { isAdmin } from "@/lib/auth";
import { listEnquiries } from "@/lib/enquiries";
import { toCsv } from "@/lib/enquiry-format";

export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response("Not signed in", { status: 401 });

  const url = new URL(request.url);
  const rows = await listEnquiries({
    type: url.searchParams.get("type") || undefined,
    status: url.searchParams.get("status") || undefined,
  });
  const stamp = new Date().toISOString().slice(0, 10);

  return new Response(`﻿${toCsv(rows)}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="buildwell-enquiries-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
