import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Calendar, Users, Zap, Trophy, Hammer, Sparkles } from "lucide-react"
import Link from "next/link"

const timelineEvents = [
  {
    date: "January 2024",
    title: "The Chilling SMP Launch",
    description: "Our server officially opened its doors to the community with a small group of dedicated players.",
    icon: Sparkles,
    type: "milestone",
    details: "Started with vanilla Minecraft 1.20.4, focusing on building a tight-knit community.",
  },
  {
    date: "February 2024",
    title: "First Major Build Event",
    description: "Community came together to build the spawn town, establishing our first major collaborative project.",
    icon: Hammer,
    type: "event",
    details: "Over 20 players contributed to the spawn area, creating shops, roads, and community spaces.",
  },
  {
    date: "March 2024",
    title: "Plugin Integration Begins",
    description: "Added our first custom plugins including ChillClaims for land protection and ChillEconomy.",
    icon: Zap,
    type: "update",
    details: "Introduced land claiming system and server economy to enhance gameplay experience.",
  },
  {
    date: "April 2024",
    title: "50 Player Milestone",
    description: "Reached our first major player milestone with 50 active community members.",
    icon: Users,
    type: "milestone",
    details: "Celebrated with a server-wide treasure hunt and community awards ceremony.",
  },
  {
    date: "May 2024",
    title: "Custom Datapacks Launch",
    description: "Introduced our first custom datapacks including Enhanced Villages and Quality of Life improvements.",
    icon: Trophy,
    type: "update",
    details: "Added custom villager trades, improved mob spawning, and various gameplay enhancements.",
  },
  {
    date: "June 2024",
    title: "Summer Festival Event",
    description: "Hosted our first seasonal event with building competitions, mini-games, and community challenges.",
    icon: Calendar,
    type: "event",
    details: "Week-long celebration featuring build contests, PvP tournaments, and collaborative projects.",
  },
]

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            <Calendar className="w-4 h-4 mr-2" />
            Server Timeline
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">The Chilling SMP History</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Follow our journey from a small community server to a thriving Minecraft world with custom features and an
            amazing player base.
          </p>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Wiki Home
            </Button>
          </Link>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

            <div className="space-y-12">
              {timelineEvents.map((event, index) => {
                const IconComponent = event.icon
                return (
                  <div key={index} className="relative flex items-start gap-8">
                    {/* Timeline dot */}
                    <div className="hidden md:flex w-16 h-16 bg-card border-2 border-border rounded-full items-center justify-center relative z-10">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 md:ml-0 ml-0">
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-3 md:hidden">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <IconComponent className="w-5 h-5 text-primary" />
                              </div>
                              <Badge
                                variant={
                                  event.type === "milestone"
                                    ? "default"
                                    : event.type === "event"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {event.type}
                              </Badge>
                            </div>
                            <Badge
                              variant={
                                event.type === "milestone"
                                  ? "default"
                                  : event.type === "event"
                                    ? "secondary"
                                    : "outline"
                              }
                              className="hidden md:inline-flex"
                            >
                              {event.type}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground font-medium">{event.date}</p>
                            <CardTitle className="text-xl">{event.title}</CardTitle>
                            <CardDescription className="text-base">{event.description}</CardDescription>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{event.details}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Server Statistics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-primary">6</CardTitle>
                <CardDescription>Months Online</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-primary">50+</CardTitle>
                <CardDescription>Active Players</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-primary">15</CardTitle>
                <CardDescription>Custom Plugins</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-primary">8</CardTitle>
                <CardDescription>Custom Datapacks</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">© 2024 The Chilling SMP. Built with love for our community.</p>
        </div>
      </footer>
    </div>
  )
}
