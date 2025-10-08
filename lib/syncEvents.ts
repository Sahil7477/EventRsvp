import { PrismaClient } from "@prisma/client";
import fetch from "node-fetch";

const prisma = new PrismaClient();

export async function syncTicketmasterEvents(city?: string, country?: string) {
  const API_KEY = process.env.TICKETMASTER_API_KEY;
  let url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${API_KEY}`;
  if (city) url += `&city=${city}`;
  if (country) url += `&countryCode=${country}`;

  const res = await fetch(url);
  const data = await res.json();
  const events = data._embedded?.events || [];

  for (const event of events) {
    await prisma.event.upsert({
      where: { id: event.id },
      update: {},
      create: {
        id: event.id,
        title: event.name,
        date: new Date(event.dates.start.localDate),
        location: `${event._embedded?.venues?.[0]?.city?.name}, ${event._embedded?.venues?.[0]?.country?.name}`,
        source: "ticketmaster",
      },
    });
  }

  return events.length;
}
