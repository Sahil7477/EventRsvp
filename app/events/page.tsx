"use client"

import { useQuery } from "@apollo/client/react"
import { gql } from "@apollo/client"
import { client } from "@/lib/apollo"
import ProtectedRoute from "@/components/ProtectedRoutes"
import { Spinner } from "@/components/ui/spinner"
import {  type Event } from "@/components/event-card"
import EventCard from "@/components/event-card"
import { useEffect } from "react"

const GET_ALL_EVENTS = gql`
  query GetAllEvents {
    events {
      id
      title
      location
      rsvps {
        id
        name
        attending
      }
    }
  }
`

type GetAllEventsData = {
  events: Event[]
}

export default function AllEventsPage() {
  const { data, loading, error,refetch } = useQuery<GetAllEventsData>(GET_ALL_EVENTS, {
    client,
    
  })

   useEffect(() => {
    console.log("Refetching events...");
    refetch(); 
  }, []); 


  if (loading) {
    return (
      <ProtectedRoute>
        <div className="p-6">
          <div className="flex items-center gap-2 rounded-md border bg-card px-4 py-3 text-muted-foreground">
            <Spinner className="h-4 w-4" />
            <span>Loading events...</span>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="p-6">
          <div className="rounded-md border bg-card px-4 py-3 text-destructive">
            Error loading events: {error.message}
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  const events = data?.events || []

  return (
    <ProtectedRoute>
      <main className="p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-balance">All Events Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">Browse all events and see who’s attending.</p>
        </header>

        {events.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-muted/30 p-10 text-center">
            <p className="text-muted-foreground">No events found in the database.</p>
          </div>
        ) : (
          <section aria-label="Events list" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </section>
        )}
      </main>
    </ProtectedRoute>
  )
}
