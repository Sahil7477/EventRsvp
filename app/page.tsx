"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

function BackgroundDetailing() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.border)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 dark:opacity-20" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -left-16 bottom-10 h-44 w-44 rounded-full bg-accent/40 blur-2xl opacity-50" />
    </div>
  )
}

export default function LoginShowcasePage() {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden bg-background text-foreground">
      <BackgroundDetailing />
      <header className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          Event RSVP - Sign In
        </h1>
      </header>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-6 pb-16">
        <MinimalCardLogin />
      </section>
    </main>
  )
}

function MinimalCardLogin() {
  const [name, setName] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const router = useRouter()

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!name.trim()) {
      setError("Name is required. Please enter your name to continue.")
      return
    }
    setError(null)
    localStorage.setItem("username", name)
    router.push("/home") 
  }

  return (
    <Card className="mx-auto w-full max-w-md ">
      <CardHeader>
        <CardTitle className="text-xl">Sign in</CardTitle>
        <CardDescription>Enter your name to access your account.</CardDescription>
      </CardHeader>
      <form onSubmit={onSubmit} noValidate>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name-minimal">Name</Label>
            <Input
              id="name-minimal"
              name="name"
              placeholder="Ada Lovelace"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {error && (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 p-2 text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full mt-7">
            Continue
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
