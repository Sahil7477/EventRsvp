"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { Menu, User, LogOut, LogIn } from "lucide-react"

type LinkItem = { href: string; label: string }

const links: LinkItem[] = [
  { href: "/home", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/rsvp", label: "RSVP" },
]

function ActiveLink({
  href,
  label,
  className,
  onClick,
}: LinkItem & { className?: string; onClick?: () => void }) {
  const pathname = usePathname()
  const isActive = pathname === href
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "px-2 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isActive ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:text-foreground hover:bg-muted",
        className
      )}
    >
      {label}
    </Link>
  )
}

export function NavbarDesignA() {
  const [open, setOpen] = React.useState(false)
  const [username, setUsername] = React.useState<string | null>(null)
  const router = useRouter()

  React.useEffect(() => {
    const storedName = localStorage.getItem("username")
    setUsername(storedName)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("username")
    setUsername(null)
    router.push("/") // Redirect to login page
  }

  const isLoggedIn = !!username

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <nav
        className="mx-auto max-w-6xl h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between"
        aria-label="Global"
      >
        {/* Left side brand name */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-semibold text-lg text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
          >
            Global Event RSVP
          </Link>
        </div>

        {/* Logged In View */}
        {isLoggedIn ? (
          <>
            {/* Desktop Nav */}
            <div className="hidden md:block">
              <NavigationMenu>
                <NavigationMenuList>
                  {links.map((l) => (
                    <NavigationMenuItem key={l.href}>
                      <NavigationMenuLink asChild>
                        <ActiveLink href={l.href} label={l.label} />
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            {/* Desktop user info */}
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Hi, <span className="font-semibold text-foreground">{username}</span>
              </span>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                <div className="mt-4 flex flex-col gap-1">
                  {links.map((l) => (
                    <ActiveLink
                      key={l.href}
                      href={l.href}
                      label={l.label}
                      onClick={() => setOpen(false)}
                      className="text-base"
                    />
                  ))}
                </div>
                <div className="mt-6 border-t pt-4">
                  <p className="text-sm text-muted-foreground mb-3">
                    Signed in as <span className="font-semibold">{username}</span>
                  </p>
                  <Button variant="destructive" className="w-full" onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </Button>
                </div>
                <SheetClose className="sr-only">Close</SheetClose>
              </SheetContent>
            </Sheet>
          </>
        ) : (
          /* Logged Out View */
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/">
                <LogIn className="h-4 w-4 mr-2" />
                Sign in
              </Link>
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}

export default function NavbarDesignsDemo() {
  return (
    <main>
      <NavbarDesignA />
    </main>
  )
}
