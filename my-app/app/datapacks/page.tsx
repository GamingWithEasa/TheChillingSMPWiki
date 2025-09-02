import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { Package, Sparkles, Wrench, Eye, Zap, Download, Info, CheckCircle } from "lucide-react"
import Link from "next/link"

const datapackCategories = [
  {
    id: "gameplay",
    name: "Gameplay",
    icon: Zap,
    datapacks: [
      {
        name: "Enhanced Villages",
        version: "v2.1",
        description:
          "Completely overhauls village generation with new structures, villager professions, and trading systems.",
        status: "active",
        features: [
          "15+ new village building types",
          "Custom villager professions (Blacksmith, Enchanter, etc.)",
          "Unique trades with rare items",
          "Village-specific decorations and themes",
          "Improved village layouts and pathfinding",
        ],
        mechanics: [
          "Villages now spawn with themed decorations based on biome",
          "New villager workstations provide unique trades",
          "Village wells now function as water sources",
          "Custom village guards patrol at night",
        ],
        installation: "Automatically active on server join",
        compatibility: "Compatible with all other datapacks",
      },
      {
        name: "Mob Variants",
        version: "v1.8",
        description: "Adds visual and behavioral variants to existing mobs for increased diversity.",
        status: "active",
        features: [
          "50+ new mob textures and variants",
          "Rare mob spawns with special drops",
          "Biome-specific mob adaptations",
          "Custom mob behaviors and AI",
          "Special boss variants with unique loot",
        ],
        mechanics: [
          "Mobs have a 10% chance to spawn as variants",
          "Desert zombies are immune to sun damage",
          "Snow golems leave snow trails in cold biomes",
          "Ocean variants of common mobs spawn near water",
        ],
        installation: "Automatically active on server join",
        compatibility: "Works with vanilla mob farms",
      },
    ],
  },
  {
    id: "quality",
    name: "Quality of Life",
    icon: Wrench,
    datapacks: [
      {
        name: "Better Crafting",
        version: "v3.0",
        description: "Improves the crafting experience with recipe shortcuts and bulk crafting options.",
        status: "active",
        features: [
          "Bulk crafting for common items",
          "Recipe shortcuts and alternatives",
          "Automatic tool repair recipes",
          "Stackable food items",
          "Quick craft buttons in inventory",
        ],
        mechanics: [
          "Shift-click to craft maximum possible amount",
          "Alternative recipes using similar materials",
          "Damaged tools can be combined for repairs",
          "Food items stack to 64 instead of 16",
        ],
        installation: "Automatically active on server join",
        compatibility: "Compatible with all crafting plugins",
      },
      {
        name: "Smart Farms",
        version: "v2.3",
        description: "Enhances farming with automatic replanting, crop growth indicators, and harvest improvements.",
        status: "active",
        features: [
          "Automatic crop replanting",
          "Visual growth stage indicators",
          "Improved bone meal efficiency",
          "Weather-based growth bonuses",
          "Crop rotation benefits",
        ],
        mechanics: [
          "Breaking fully grown crops automatically replants seeds",
          "Crops show particle effects when ready to harvest",
          "Rain provides 25% faster growth",
          "Rotating crops increases yield by 15%",
        ],
        installation: "Automatically active on server join",
        compatibility: "Works with existing farms",
      },
      {
        name: "Inventory Tweaks",
        version: "v1.9",
        description: "Small but impactful improvements to inventory management and item handling.",
        status: "active",
        features: [
          "Auto-sort inventory on pickup",
          "Smart item stacking",
          "Quick deposit to nearby chests",
          "Tool durability warnings",
          "Automatic torch placement",
        ],
        mechanics: [
          "Items automatically sort into logical groups",
          "Similar items stack together when possible",
          "Right-click chests to quick-deposit matching items",
          "Tools flash red when below 10% durability",
        ],
        installation: "Automatically active on server join",
        compatibility: "Compatible with inventory plugins",
      },
    ],
  },
  {
    id: "visual",
    name: "Visual Enhancements",
    icon: Eye,
    datapacks: [
      {
        name: "Particle Effects Plus",
        version: "v1.5",
        description: "Adds beautiful particle effects to various game actions and environments.",
        status: "active",
        features: [
          "Mining particle effects",
          "Spell-casting visual effects",
          "Environmental ambiance particles",
          "Tool enchantment glows",
          "Weather enhancement effects",
        ],
        mechanics: [
          "Different ores produce unique particles when mined",
          "Enchanted tools show glowing particle trails",
          "Forests have floating leaf particles",
          "Lightning creates lingering electrical effects",
        ],
        installation: "Automatically active on server join",
        compatibility: "Performance-optimized for all clients",
      },
      {
        name: "Custom Textures",
        version: "v2.0",
        description: "Adds custom textures for blocks, items, and UI elements to enhance the visual experience.",
        status: "active",
        features: [
          "HD texture variants for common blocks",
          "Custom item textures for rare materials",
          "Improved UI elements and icons",
          "Seasonal texture changes",
          "Biome-specific block variants",
        ],
        mechanics: [
          "Textures automatically adapt to client capabilities",
          "Seasonal changes occur during server events",
          "Rare materials have animated textures",
          "Biome variants blend seamlessly with surroundings",
        ],
        installation: "Automatically active on server join",
        compatibility: "Works with most resource packs",
      },
    ],
  },
  {
    id: "utility",
    name: "Utilities",
    icon: Sparkles,
    datapacks: [
      {
        name: "Advanced Redstone",
        version: "v1.7",
        description: "Expands redstone functionality with new components and improved mechanics.",
        status: "active",
        features: [
          "Wireless redstone transmission",
          "Logic gate blocks",
          "Improved hopper mechanics",
          "Redstone timers and counters",
          "Multi-state switches",
        ],
        mechanics: [
          "Redstone signals can be transmitted through ender pearls",
          "Logic gates perform AND, OR, NOT operations",
          "Hoppers can filter items more precisely",
          "Timers provide precise delay control",
        ],
        installation: "Automatically active on server join",
        compatibility: "Enhances existing redstone builds",
      },
      {
        name: "Teleportation Network",
        version: "v1.4",
        description: "Creates a network of teleportation points for easy travel across the server.",
        status: "active",
        features: [
          "Public teleportation hubs",
          "Private warp points",
          "Interdimensional travel",
          "Teleportation costs and cooldowns",
          "Network expansion tools",
        ],
        mechanics: [
          "Hubs connect major server locations",
          "Private warps require permission setup",
          "Nether and End have dedicated networks",
          "Usage costs scale with distance",
        ],
        installation: "Automatically active on server join",
        compatibility: "Integrates with teleportation plugins",
      },
    ],
  },
]

export default function DatapacksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            <Package className="w-4 h-4 mr-2" />
            Custom Datapacks
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Datapacks Guide</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Discover all the custom datapacks that enhance your gameplay experience on The Chilling SMP with new
            features, mechanics, and improvements.
          </p>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Wiki Home
            </Button>
          </Link>
        </div>
      </section>

      {/* Datapacks Documentation */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="gameplay" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
              {datapackCategories.map((category) => {
                const IconComponent = category.icon
                return (
                  <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.name}</span>
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {datapackCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">{category.name} Datapacks</h2>
                  <p className="text-muted-foreground">
                    {category.datapacks.length} datapack{category.datapacks.length !== 1 ? "s" : ""} in this category
                  </p>
                </div>

                <div className="grid gap-8">
                  {category.datapacks.map((datapack, index) => (
                    <Card key={index} className="overflow-hidden">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-2xl flex items-center gap-3">
                              {datapack.name}
                              <Badge variant="outline">{datapack.version}</Badge>
                              <Badge variant={datapack.status === "active" ? "default" : "secondary"}>
                                <CheckCircle className="w-3 h-3 mr-1" />
                                {datapack.status}
                              </Badge>
                            </CardTitle>
                            <CardDescription className="text-base mt-2">{datapack.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Features */}
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Features</h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {datapack.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                                <span className="text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Mechanics */}
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">How It Works</h4>
                          <div className="space-y-2">
                            {datapack.mechanics.map((mechanic, mechanicIndex) => (
                              <div key={mechanicIndex} className="bg-muted/50 rounded-lg p-3">
                                <p className="text-sm text-muted-foreground">{mechanic}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Installation & Compatibility */}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-primary/5 rounded-lg p-4">
                            <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Download className="w-4 h-4" />
                              Installation
                            </h5>
                            <p className="text-sm text-muted-foreground">{datapack.installation}</p>
                          </div>
                          <div className="bg-accent/5 rounded-lg p-4">
                            <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Info className="w-4 h-4" />
                              Compatibility
                            </h5>
                            <p className="text-sm text-muted-foreground">{datapack.compatibility}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Installation Guide */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Installation & Usage</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  Automatic Installation
                </CardTitle>
                <CardDescription>All datapacks are automatically active when you join the server</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  No manual installation required! All custom datapacks are server-side and automatically apply to your
                  gameplay experience.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Join the server to access all features
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    No client-side mods needed
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Works with any Minecraft client
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-accent" />
                  Performance Impact
                </CardTitle>
                <CardDescription>Optimized for smooth gameplay experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  All datapacks are carefully optimized to ensure minimal impact on server and client performance.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    Efficient code and minimal lag
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    Regular performance monitoring
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    Compatible with low-end devices
                  </li>
                </ul>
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
