import { prisma } from "./lib/prisma"; // adjust path if needed

async function main() {
  const events = await prisma.event.findMany();
  console.log("Events in DB:", events);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });