"use client"

import { useQuery } from "@apollo/client/react"
import { gql } from "@apollo/client"
import { client } from "@/lib/apollo"
import ProtectedRoute from "@/components/ProtectedRoutes"
import { Spinner } from "@/components/ui/spinner"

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

type Event = {
  id: string
  title: string
  location?: string
  rsvps?: { id: string; name: string; attending: boolean }[]
}

type GetAllEventsData = {
  events: Event[]
}

export default function AllEventsPage() {
  const { data, loading, error } = useQuery<GetAllEventsData>(GET_ALL_EVENTS, { client })

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex items-center gap-2 p-6 text-muted-foreground">
          <Spinner className="h-4 w-4" />
          <span>Loading events...</span>
        </div>
      </ProtectedRoute>
    )
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="p-6 text-red-500">
          Error loading events: {error.message}
        </div>
      </ProtectedRoute>
    )
  }

  const events = data?.events || []

  return (
    <ProtectedRoute>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">All Events Overview</h1>

        {events.length === 0 ? (
          <p className="text-muted-foreground">No events found in the database.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((event: any) => {
              const attendees = event.rsvps?.filter((r: any) => r.attending) || []

              return (
                <div
                  key={event.id}
                  className="border rounded-lg p-4 shadow-sm bg-card hover:shadow-md transition"
                >
                  <h2 className="text-lg font-semibold">{event.title}</h2>
                  <p className="text-sm text-muted-foreground mb-2">{event.location || "No location"}</p>
                  
                  <p className="font-medium mb-1">🧍 Attendees ({attendees.length}):</p>
                  {attendees.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No attendees yet</p>
                  ) : (
                    <ul className="text-sm list-disc list-inside">
                      {attendees.map((a: any) => (
                        <li key={a.id}>{a.name}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
