"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    const username = localStorage.getItem("username")
    if (!username) {
      router.replace("/") 
      setIsAuthenticated(false)
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  if (isAuthenticated === null) return null 
  if (!isAuthenticated) return null 

  return <>{children}</>
}
