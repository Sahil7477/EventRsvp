"use client" // Must be first line for client-side hooks

import { useState } from "react"
import { useLazyQuery, useMutation } from "@apollo/client/react"
import { gql } from "@apollo/client"
import { client } from "@/lib/apollo"

import EventCard from "@/components/EventCard"
import RSVPForm from "@/components/RSVPForm"
import SearchForm from "@/components/SearchForm"
import { Spinner } from "@/components/ui/spinner"
import NameForm from "@/components/NameForm"
import Navbar from "@/components/Navbar"
import ProtectedRoute from "@/components/ProtectedRoutes"

interface RSVP {
  id: string
  name: string
  attending: boolean
  eventId: string
}

interface Event {
  id: string
  title: string
  date: string
  location?: string
  rsvps: RSVP[]
}

interface EventsData {
  events: Event[]
}

interface EventsVars {
  city?: string
  country?: string
}

// GraphQL Queries & Mutations
const GET_EVENTS = gql`
  query Events($city: String, $country: String) {
    events(city: $city, country: $country) {
      id
      title
      date
      location
      rsvps { id name attending eventId }
    }
  }
`

const RSVP_MUTATION = gql`
  mutation RSVP($eventId: String!, $name: String!, $attending: Boolean!) {
    rsvp(eventId: $eventId, name: $name, attending: $attending) { id }
  }
`

export default function Home() {
    
  const [name, setName] = useState<string>("")

  // Apollo hooks
  const [getEvents, { data, loading }] = useLazyQuery<EventsData, EventsVars>(GET_EVENTS, { client })
  const [rsvp] = useMutation(RSVP_MUTATION, { client })

  const handleRSVP = async (eventId: string, attending: boolean) => {
    if (!name) return alert("Set your name first!")
    await rsvp({
      variables: { eventId, name, attending },
    })
    // getEvents({ variables: {} }) 
  }

  return (
    <ProtectedRoute>
    <>
    <Navbar />
     
      <main className="mx-auto grid w-full max-w-4xl gap-6 p-6">
      
        <header className="grid gap-1">
          <h1 className="text-3xl font-bold text-pretty">Global Event RSVP</h1>
          <p className="text-sm text-muted-foreground text-pretty">
            Find events by city and country, then RSVP with your name.
          </p>
        </header>

        {/* Styled name form */}
        <NameForm onSubmit={setName} />

        {/* Styled search form */}
        <SearchForm onSearch={(city, country) => getEvents({ variables: { city, country } })} />

        
        {loading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground" role="status" aria-live="polite">
            <Spinner className="h-4 w-4" />
            <span>Loading events...</span>
          </div>
        )}

        {/* Empty state */}
        {!loading && data?.events?.length === 0 && (
          <div className="rounded-lg border bg-card p-6 text-center">
            <p className="text-sm text-muted-foreground">No events found. Try a different city or country.</p>
          </div>
        )}

        {/* Grid layout for event cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-live="polite">
          {data?.events?.map((event) => (
            <EventCard key={event.id} {...event} onRSVP={handleRSVP} />
          ))}
        </section>
      </main>
    </>
    </ProtectedRoute>
  )
}
