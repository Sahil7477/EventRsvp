import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export const eventResolvers = {
  Query: {
    allEvents: async () => {
      return await prisma.event.findMany()
    },
  },
}
