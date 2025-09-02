"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { Search, FileText, History, Puzzle, Package, X } from "lucide-react"
import Link from "next/link"

// Search data structure
const searchData = [
  // History content
  {
    id: "history-launch",
    title: "The Chilling SMP Launch",
    content: "Server officially opened doors community small group dedicated players vanilla Minecraft",
    category: "History",
    type: "Event",
    url: "/history",
    date: "January 2024",
  },
  {
    id: "history-build-event",
    title: "First Major Build Event",
    content: "Community came together build spawn town collaborative project players contributed shops roads",
    category: "History",
    type: "Event",
    url: "/history",
    date: "February 2024",
  },
  {
    id: "history-plugins",
    title: "Plugin Integration Begins",
    content: "Added first custom plugins ChillClaims land protection ChillEconomy server economy",
    category: "History",
    type: "Update",
    url: "/history",
    date: "March 2024",
  },

  // Plugin content
  {
    id: "plugin-chillclaims",
    title: "ChillClaims",
    content:
      "Advanced land claiming protection system visualization permissions claim expansion subdivision grief protection",
    category: "Plugins",
    type: "Land Protection",
    url: "/plugins",
    commands: ["/claim", "/unclaim", "/trust", "/untrust", "/claimlist"],
  },
  {
    id: "plugin-chilleconomy",
    title: "ChillEconomy",
    content: "Complete economy system shops auctions player trading daily rewards job system bank interest",
    category: "Plugins",
    type: "Economy",
    url: "/plugins",
    commands: ["/balance", "/pay", "/shop", "/ah", "/jobs", "/bank"],
  },
  {
    id: "plugin-chillchat",
    title: "ChillChat",
    content: "Enhanced chat system channels private messaging moderation tools formatting colors anti-spam",
    category: "Plugins",
    type: "Social",
    url: "/plugins",
    commands: ["/msg", "/r", "/ch", "/ignore", "/mail"],
  },
  {
    id: "plugin-chillutils",
    title: "ChillUtils",
    content: "Collection utility commands quality life improvements home warp teleportation inventory management",
    category: "Plugins",
    type: "Utilities",
    url: "/plugins",
    commands: ["/sethome", "/home", "/tpa", "/back", "/spawn"],
  },

  // Datapack content
  {
    id: "datapack-villages",
    title: "Enhanced Villages",
    content:
      "Completely overhauls village generation new structures villager professions trading systems themed decorations",
    category: "Datapacks",
    type: "Gameplay",
    url: "/datapacks",
    features: ["15+ new building types", "Custom professions", "Unique trades"],
  },
  {
    id: "datapack-mobs",
    title: "Mob Variants",
    content: "Visual behavioral variants existing mobs increased diversity rare spawns special drops biome adaptations",
    category: "Datapacks",
    type: "Gameplay",
    url: "/datapacks",
    features: ["50+ new textures", "Rare mob spawns", "Biome adaptations"],
  },
  {
    id: "datapack-crafting",
    title: "Better Crafting",
    content: "Improves crafting experience recipe shortcuts bulk crafting automatic tool repair stackable food",
    category: "Datapacks",
    type: "Quality of Life",
    url: "/datapacks",
    features: ["Bulk crafting", "Recipe shortcuts", "Tool repair"],
  },
  {
    id: "datapack-farms",
    title: "Smart Farms",
    content:
      "Enhances farming automatic replanting crop growth indicators harvest improvements weather bonuses rotation",
    category: "Datapacks",
    type: "Quality of Life",
    url: "/datapacks",
    features: ["Auto replanting", "Growth indicators", "Weather bonuses"],
  },
]

const categories = ["All", "History", "Plugins", "Datapacks"]
const types = [
  "All",
  "Event",
  "Update",
  "Land Protection",
  "Economy",
  "Social",
  "Utilities",
  "Gameplay",
  "Quality of Life",
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedType, setSelectedType] = useState("All")

  const filteredResults = useMemo(() => {
    let results = searchData

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.content.toLowerCase().includes(query) ||
          (item.commands && item.commands.some((cmd) => cmd.toLowerCase().includes(query))) ||
          (item.features && item.features.some((feature) => feature.toLowerCase().includes(query))),
      )
    }

    // Filter by category
    if (selectedCategory !== "All") {
      results = results.filter((item) => item.category === selectedCategory)
    }

    // Filter by type
    if (selectedType !== "All") {
      results = results.filter((item) => item.type === selectedType)
    }

    return results
  }, [searchQuery, selectedCategory, selectedType])

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("All")
    setSelectedType("All")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            <Search className="w-4 h-4 mr-2" />
            Wiki Search
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Search the Wiki</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Find information about server history, plugins, datapacks, and more across The Chilling SMP wiki.
          </p>
        </div>
      </section>

      {/* Search Interface */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for plugins, datapacks, commands, features..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-lg"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Filters</h3>
              {(selectedCategory !== "All" || selectedType !== "All" || searchQuery) && (
                <Button variant="outline" size="sm" onClick={clearFilters}>
                  <X className="w-4 h-4 mr-2" />
                  Clear Filters
                </Button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Type</label>
                <div className="flex flex-wrap gap-2">
                  {types.map((type) => (
                    <Button
                      key={type}
                      variant={selectedType === type ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedType(type)}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                {filteredResults.length} result{filteredResults.length !== 1 ? "s" : ""} found
              </h3>
            </div>

            {filteredResults.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No results found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or filters to find what you're looking for.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredResults.map((result) => (
                  <Card key={result.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            {result.category === "History" && <History className="w-5 h-5 text-primary" />}
                            {result.category === "Plugins" && <Puzzle className="w-5 h-5 text-primary" />}
                            {result.category === "Datapacks" && <Package className="w-5 h-5 text-primary" />}
                          </div>
                          <div>
                            <CardTitle className="text-xl">{result.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline">{result.category}</Badge>
                              <Badge variant="secondary">{result.type}</Badge>
                              {result.date && <span className="text-sm text-muted-foreground">{result.date}</span>}
                            </div>
                          </div>
                        </div>
                        <Link href={result.url}>
                          <Button variant="outline" size="sm">
                            <FileText className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{result.content}</p>

                      {result.commands && (
                        <div className="mb-4">
                          <h5 className="font-medium text-foreground mb-2">Commands:</h5>
                          <div className="flex flex-wrap gap-2">
                            {result.commands.slice(0, 4).map((command, index) => (
                              <code key={index} className="text-xs bg-muted px-2 py-1 rounded">
                                {command}
                              </code>
                            ))}
                            {result.commands.length > 4 && (
                              <span className="text-xs text-muted-foreground">+{result.commands.length - 4} more</span>
                            )}
                          </div>
                        </div>
                      )}

                      {result.features && (
                        <div>
                          <h5 className="font-medium text-foreground mb-2">Features:</h5>
                          <div className="flex flex-wrap gap-2">
                            {result.features.slice(0, 3).map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                            {result.features.length > 3 && (
                              <span className="text-xs text-muted-foreground">+{result.features.length - 3} more</span>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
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
