// components/NameForm.tsx
"use client"
import { useState } from "react"

interface NameFormProps {
  onSubmit: (name: string) => void
}

export default function NameForm({ onSubmit }: NameFormProps) {
  const [name, setName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name) return alert("Enter your name")
    onSubmit(name)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="border rounded px-2 py-1 flex-1"
        required
      />
      <button className="px-3 py-1 bg-blue-500 text-white rounded">Set Name</button>
    </form>
  )
}
