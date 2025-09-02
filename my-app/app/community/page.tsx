import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Users, MessageSquare, Shield, Heart, ExternalLink, BookOpen } from "lucide-react"
import Link from "next/link"

const communityRules = [
  {
    title: "Be Respectful",
    description: "Treat all players with kindness and respect. No harassment, discrimination, or toxic behavior.",
    icon: Heart,
  },
  {
    title: "No Griefing",
    description:
      "Don't destroy or modify other players' builds without permission. Use the claiming system to protect your builds.",
    icon: Shield,
  },
  {
    title: "Keep Chat Clean",
    description:
      "No spam, excessive caps, or inappropriate content in chat. Use private messages for personal conversations.",
    icon: MessageSquare,
  },
  {
    title: "Play Fair",
    description: "No cheating, hacking, or exploiting bugs. Report any issues to staff instead of abusing them.",
    icon: Users,
  },
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            <Users className="w-4 h-4 mr-2" />
            Community
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Community Guidelines</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Learn about our community rules, how to get involved, and connect with other players on The Chilling SMP.
          </p>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Wiki Home
            </Button>
          </Link>
        </div>
      </section>

      {/* Community Rules */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Server Rules</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {communityRules.map((rule, index) => {
              const IconComponent = rule.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{rule.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{rule.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Getting Started</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Read the Wiki
                </CardTitle>
                <CardDescription>Familiarize yourself with server features and commands</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Start by exploring our comprehensive wiki to learn about plugins, datapacks, and server history.
                </p>
                <div className="space-y-2">
                  <Link href="/plugins">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      Learn about Plugins
                    </Button>
                  </Link>
                  <Link href="/datapacks">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      Explore Datapacks
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Protect Your Builds
                </CardTitle>
                <CardDescription>Use the claiming system to secure your creations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Use ChillClaims to protect your builds from grief and manage permissions for other players.
                </p>
                <div className="space-y-2 text-sm">
                  <code className="block bg-muted px-2 py-1 rounded">/claim</code>
                  <code className="block bg-muted px-2 py-1 rounded">/trust &lt;player&gt;</code>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Join the Community
                </CardTitle>
                <CardDescription>Connect with other players and participate in events</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Join our Discord server to chat with other players, participate in events, and get support.
                </p>
                <Button className="w-full">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Join Discord
                </Button>
              </CardContent>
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
