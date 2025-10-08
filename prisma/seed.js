// prisma/seed.ts
import{ PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Sample events
  const events = [
    {
      title: "Tech Conference",
      date: new Date("2025-10-10T09:00:00Z"),
      location: "Bangalore, India",
      source: "seed",
    },
    {
      title: "Music Festival",
      date: new Date("2025-10-15T18:00:00Z"),
      location: "New York, US",
      source: "seed",
    },
    {
      title: "Art Workshop",
      date: new Date("2025-10-20T14:00:00Z"),
      location: "Berlin, Germany",
      source: "seed",
    },
    {
      title: "Startup Meetup",
      date: new Date("2025-10-12T17:00:00Z"),
      location: "London, UK",
      source: "seed",
    },
    {
      title: "Marathon",
      date: new Date("2025-10-18T06:00:00Z"),
      location: "Sydney, Australia",
      source: "seed",
    },
    {
  title: "Calvin Harris Live in Bengaluru",
  date: new Date("2025-11-09T19:00:00Z"), // Event is on November 9, 2025. Time set as 7:00 PM IST, adjust if official time is announced.
  location: "Bengaluru, India", // Exact venue to be announced on BookMyShow.
  source: "https://in.bookmyshow.com/events/calvin-harris-live-in-bengaluru/ET00461392"
},
{
  title: "Banger Issues ft. Kaustubh Aggarwal",
  date: new Date("2025-10-19T20:00:00Z"), // Event date and time (8:00 PM IST assumed)
  location: "Kolkata, India", // Replace with actual venue if available
  source: "https://in.bookmyshow.com/events/banger-issues-ft-kaustubh-aggarwal/ET00457916"
},
{
  title: "Good Boy Better Show by Aashish Solanki",
  date: new Date("2025-10-24T20:00:00Z"), // Event date and time (8:00 PM IST assumed)
  location: "Chennai, India", // Replace with actual venue if available
  source: "https://in.bookmyshow.com/events/good-boy-better-show-by-aashish-solanki/ET00355617"
},
{
  title: "ViteConf 2025",
  date: new Date("2025-10-09T09:00:00Z"),  // Conference starts on October 9, 2025 (all day event)
  location: " Amsterdam, Netherlands",
  source: "https://viteconf.amsterdam/"
},
{
  title: "React Bootcamp",
  date: new Date("2025-11-03T09:00:00Z"),  // Starts November 3, 2025 (full-day event)
  location: "Berlin, Germany",
  source: "https://javascript-days.de/berlin/react-bootcamp/"
},







  ];

 
  for (const event of events) {
    await prisma.event.create({ data: event });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
