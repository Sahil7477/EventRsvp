
"use client"
import { useState } from "react"

interface RSVPFormProps {
  eventId: string
  onSubmit: (status: "yes" | "no") => void
}

export default function RSVPForm({ eventId, onSubmit }: RSVPFormProps) {
  const [status, setStatus] = useState<"yes" | "no" | "">("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!status) return
    onSubmit(status)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 flex gap-2 items-center">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as "yes" | "no")}
        required
        className="border rounded px-2 py-1"
      >
        <option value="">RSVP</option>
        <option value="yes">Attending</option>
        <option value="no">Not Attending</option>
      </select>
      <button type="submit" className="px-3 py-1 bg-green-500 text-white rounded">
        Submit
      </button>
    </form>
  )
}
