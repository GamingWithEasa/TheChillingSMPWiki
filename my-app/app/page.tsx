import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, History, Puzzle, Package, Search, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">The Chilling SMP</h1>
                <p className="text-sm text-muted-foreground">Server Wiki & Documentation</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/history" className="text-foreground hover:text-primary transition-colors">
                Server History
              </Link>
              <Link href="/plugins" className="text-foreground hover:text-primary transition-colors">
                Plugins
              </Link>
              <Link href="/datapacks" className="text-foreground hover:text-primary transition-colors">
                Datapacks
              </Link>
              <Link href="/community" className="text-foreground hover:text-primary transition-colors">
                Community
              </Link>
            </nav>
            <Button variant="outline" size="sm" className="md:hidden bg-transparent">
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              <Users className="w-4 h-4 mr-2" />
              Active Community
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Welcome to The Chilling SMP Wiki
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Your comprehensive guide to our Minecraft server's history, custom plugins, datapacks, and everything you
              need to know to get started.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <BookOpen className="w-5 h-5 mr-2" />
              Browse Documentation
            </Button>
            <Link href="/history">
              <Button variant="outline" size="lg">
                <History className="w-5 h-5 mr-2" />
                Server Timeline
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Explore Our Wiki</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/history">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <History className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Server History</CardTitle>
                  <CardDescription>Discover the timeline and major milestones of The Chilling SMP</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    From our humble beginnings to major server events and updates.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/plugins">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                    <Puzzle className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Plugins Guide</CardTitle>
                  <CardDescription>Learn about our custom plugins and how to use them</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Detailed documentation for all server plugins and commands.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/datapacks">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Datapacks</CardTitle>
                  <CardDescription>Explore our custom datapacks and their features</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Custom gameplay enhancements and quality-of-life improvements.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/community">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Community</CardTitle>
                  <CardDescription>Connect with other players and server guidelines</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Rules, community events, and how to get involved.</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Updates Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Recent Updates</h3>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">New Datapack: Enhanced Villages</CardTitle>
                  <Badge variant="secondary">Latest</Badge>
                </div>
                <CardDescription>Added custom villager trades and village structures</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our latest datapack introduces new villager professions, custom trades, and enhanced village
                  generation with unique buildings and decorations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Plugin Update: ChillClaims v2.0</CardTitle>
                  <Badge variant="outline">Updated</Badge>
                </div>
                <CardDescription>Major improvements to land claiming system</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  The ChillClaims plugin has been updated with new features including claim visualization, improved
                  permissions, and better integration with other plugins.
                </p>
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
