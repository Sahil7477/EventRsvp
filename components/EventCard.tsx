// components/EventCard.tsx
import { useState } from "react"
import RSVPForm from "./RSVPForm"

interface EventCardProps {
   
  id: string
  title: string
  date: string
  location?: string
  onRSVP: (eventId: string, attending: boolean) => void
}

export default function EventCard({ id, title, date, location, onRSVP }: EventCardProps) {
  const [showForm, setShowForm] = useState(false)

  

  return (
    <div className="border p-4 rounded-md shadow-md">
      <h2 className="font-bold text-lg">{title}</h2>
      <p>{new Date(date).toLocaleString()}</p>
      <p>{location || "Unknown location"}</p>

      <button
        onClick={() => setShowForm((prev) => !prev)}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        RSVP
      </button>

      {showForm && (
        <RSVPForm
          eventId={id}
          onSubmit={(status) => {
            onRSVP(id, status === "yes")
            setShowForm(false)
          }}
        />
      )}
    </div>
  )
}

