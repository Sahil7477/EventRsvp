"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

type RSVP = { id: string; name: string; attending: boolean }
export type Event = {
  id: string
  title: string
  location?: string
  rsvps?: RSVP[]
}

export default function EventCard({
  event,
  className,
}: {
  event: Event
  className?: string
}) {
  const attendees = (event.rsvps || []).filter((r) => r.attending)
  return (
    <Card
      className={cn("bg-card transition-shadow hover:shadow-md border rounded-lg", className)}
      aria-labelledby={`event-${event.id}-title`}
    >
      <CardHeader className="space-y-1 pb-3">
        <CardTitle id={`event-${event.id}-title`} className="text-balance text-lg font-semibold">
          {event.title}
        </CardTitle>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="truncate max-w-full">
            {event.location || "No location"}
          </Badge>

          <Badge variant="outline" aria-label={`Attendees ${attendees.length}`}>
            {attendees.length} attending
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="mb-1 text-sm font-medium">Attendees</div>

        {attendees.length === 0 ? (
          <p className="text-sm text-muted-foreground">No attendees yet</p>
        ) : (
          <ScrollArea className="max-h-40">
            <ul className="list-disc list-inside text-sm">
              {attendees.map((a) => (
                <li key={a.id}>{a.name}</li>
              ))}
            </ul>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
