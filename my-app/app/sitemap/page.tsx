import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Map, History, Puzzle, Package, Home, Search } from "lucide-react"
import Link from "next/link"

const siteStructure = [
  {
    title: "Home",
    description: "Main wiki homepage with overview and quick navigation",
    url: "/",
    icon: Home,
    sections: ["Hero", "Quick Navigation", "Recent Updates"],
  },
  {
    title: "Server History",
    description: "Timeline of major server events and milestones",
    url: "/history",
    icon: History,
    sections: ["Server Timeline", "Major Events", "Statistics", "Milestones"],
  },
  {
    title: "Plugins Documentation",
    description: "Complete guide to all server plugins and commands",
    url: "/plugins",
    icon: Puzzle,
    sections: ["Land Protection", "Economy & Trading", "Social & Communication", "Utilities", "Administration"],
  },
  {
    title: "Datapacks Guide",
    description: "Information about custom datapacks and their features",
    url: "/datapacks",
    icon: Package,
    sections: ["Gameplay Enhancements", "Quality of Life", "Visual Enhancements", "Utilities"],
  },
  {
    title: "Search",
    description: "Search across all wiki content with filters",
    url: "/search",
    icon: Search,
    sections: ["Search Interface", "Category Filters", "Type Filters", "Results"],
  },
  {
    title: "Site Map",
    description: "Complete overview of wiki structure and navigation",
    url: "/sitemap",
    icon: Map,
    sections: ["Site Structure", "Page Overview", "Navigation Guide"],
  },
]

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            <Map className="w-4 h-4 mr-2" />
            Site Map
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Wiki Site Map</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Complete overview of The Chilling SMP wiki structure and all available pages and sections.
          </p>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Wiki Home
            </Button>
          </Link>
        </div>
      </section>

      {/* Site Structure */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Wiki Structure</h2>
          <div className="space-y-6">
            {siteStructure.map((page, index) => {
              const IconComponent = page.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{page.title}</CardTitle>
                          <CardDescription className="text-base">{page.description}</CardDescription>
                        </div>
                      </div>
                      <Link href={page.url}>
                        <Button variant="outline">Visit Page</Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Page Sections:</h4>
                      <div className="flex flex-wrap gap-2">
                        {page.sections.map((section, sectionIndex) => (
                          <Badge key={sectionIndex} variant="outline">
                            {section}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Quick Navigation</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteStructure.slice(0, 6).map((page, index) => {
              const IconComponent = page.icon
              return (
                <Link key={index} href={page.url}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{page.title}</CardTitle>
                      <CardDescription>{page.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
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
