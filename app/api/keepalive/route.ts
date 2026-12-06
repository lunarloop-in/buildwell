import { connection } from "next/server";
import { pingStore } from "@/lib/enquiries";

// Called daily by the Vercel cron in vercel.json so a free Supabase project is not paused for inactivity.
export async function GET(request: Request) {
  await connection();

  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }

  try {
    const store = await pingStore();
    return Response.json({ ok: true, store });
  } catch (error) {
    console.error("Keep-alive failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
