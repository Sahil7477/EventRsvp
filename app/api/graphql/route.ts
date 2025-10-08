import { NextRequest } from "next/server"
import { ApolloServer } from "@apollo/server"
import { startServerAndCreateNextHandler } from "@as-integrations/next"
import { gql } from "graphql-tag"
import { prisma } from "@/lib/prisma"

// --- Schema ---
const typeDefs = gql`
  type Event {
    id: ID!
    title: String!
    date: String!
    location: String
    source: String
    rsvps: [RSVP!]
  }

  type RSVP {
    id: ID!
    name: String!
    attending: Boolean!
    eventId: String!
  }

  type Query {
    events(city: String, country: String): [Event!]!
  }

  type Mutation {
    createEvent(title: String!, date: String!, location: String): Event!
    rsvp(eventId: String!, name: String!, attending: Boolean!): RSVP!
  }
`

// --- Resolvers ---
const resolvers = {
  Query: {
    events: async (_: any, args: any) => {
      const { city, country } = args
      const where: any = {}
      if (city) where.location = { contains: city, mode: "insensitive" }
      if (country) where.location = { contains: country, mode: "insensitive" }

      return prisma.event.findMany({
        where,
        include: { rsvps: true },
        orderBy: { date: "asc" },
      })
    },
  },
  Mutation: {
    createEvent: async (_: any, args: any) => {
      return prisma.event.create({
        data: { ...args, source: "local" },
      })
    },
    rsvp: async (_: any, args: any) => {
      return prisma.rSVP.create({
        data: { ...args },
      })
    },
  },
}


const server = new ApolloServer({
  typeDefs,
  resolvers,
})

const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async () => ({ prisma }),
})


export { handler as GET, handler as POST }
