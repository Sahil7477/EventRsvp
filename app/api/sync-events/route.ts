import { NextResponse } from "next/server";
import { syncTicketmasterEvents } from "../../../lib/syncEvents";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city") || undefined;
  const country = searchParams.get("country") || undefined;

  const count = await syncTicketmasterEvents(city, country);
  return NextResponse.json({ message: `Synced ${count} events` });
}
