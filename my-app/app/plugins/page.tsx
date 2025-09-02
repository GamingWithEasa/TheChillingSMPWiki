"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { Shield, Coins, Zap, Settings, MessageSquare, Map, Code, Copy, ExternalLink } from "lucide-react"
import Link from "next/link"

const pluginCategories = [
  {
    id: "protection",
    name: "Land Protection",
    icon: Shield,
    plugins: [
      {
        name: "ChillClaims",
        version: "v2.0",
        description: "Advanced land claiming and protection system with visualization and permissions.",
        features: [
          "Visual claim boundaries",
          "Flexible permission system",
          "Claim expansion and subdivision",
          "Automatic grief protection",
          "Integration with economy system",
        ],
        commands: [
          { command: "/claim", description: "Create a new claim at your current location" },
          { command: "/unclaim", description: "Remove a claim you own" },
          { command: "/trust <player>", description: "Give a player access to your claim" },
          { command: "/untrust <player>", description: "Remove player access from your claim" },
          { command: "/claimlist", description: "View all your claims" },
          { command: "/abandonclaim", description: "Abandon the claim you're standing in" },
          { command: "/claimexpand <amount>", description: "Expand your current claim" },
          { command: "/claiminfo", description: "Get information about the current claim" },
        ],
      },
    ],
  },
  {
    id: "economy",
    name: "Economy & Trading",
    icon: Coins,
    plugins: [
      {
        name: "ChillEconomy",
        version: "v1.5",
        description: "Complete economy system with shops, auctions, and player trading.",
        features: [
          "Player shops and chest shops",
          "Auction house system",
          "Daily rewards and bonuses",
          "Job system with payouts",
          "Bank system with interest",
        ],
        commands: [
          { command: "/balance", description: "Check your current balance" },
          { command: "/pay <player> <amount>", description: "Send money to another player" },
          { command: "/shop", description: "Open the server shop GUI" },
          { command: "/ah", description: "Open the auction house" },
          { command: "/jobs", description: "View available jobs and your progress" },
          { command: "/bank", description: "Access your bank account" },
          { command: "/daily", description: "Claim your daily reward" },
          { command: "/baltop", description: "View the richest players leaderboard" },
        ],
      },
    ],
  },
  {
    id: "social",
    name: "Social & Communication",
    icon: MessageSquare,
    plugins: [
      {
        name: "ChillChat",
        version: "v1.3",
        description: "Enhanced chat system with channels, private messaging, and moderation tools.",
        features: [
          "Multiple chat channels",
          "Private messaging system",
          "Chat formatting and colors",
          "Anti-spam protection",
          "Message history and logging",
        ],
        commands: [
          { command: "/msg <player> <message>", description: "Send a private message" },
          { command: "/r <message>", description: "Reply to the last private message" },
          { command: "/ch <channel>", description: "Switch to a different chat channel" },
          { command: "/ignore <player>", description: "Ignore messages from a player" },
          { command: "/unignore <player>", description: "Stop ignoring a player" },
          { command: "/mail send <player> <message>", description: "Send offline mail" },
          { command: "/mail read", description: "Read your offline mail" },
        ],
      },
      {
        name: "ChillParties",
        version: "v1.1",
        description: "Party system for group activities and shared experiences.",
        features: [
          "Create and manage parties",
          "Party chat channel",
          "Shared teleportation",
          "Party-wide effects",
          "Leader permissions",
        ],
        commands: [
          { command: "/party create", description: "Create a new party" },
          { command: "/party invite <player>", description: "Invite a player to your party" },
          { command: "/party accept", description: "Accept a party invitation" },
          { command: "/party leave", description: "Leave your current party" },
          { command: "/party chat <message>", description: "Send a message to party chat" },
          { command: "/party tp <player>", description: "Teleport to a party member" },
        ],
      },
    ],
  },
  {
    id: "utilities",
    name: "Utilities & Quality of Life",
    icon: Zap,
    plugins: [
      {
        name: "ChillUtils",
        version: "v2.2",
        description: "Collection of utility commands and quality of life improvements.",
        features: [
          "Home and warp system",
          "Teleportation commands",
          "Inventory management",
          "Time and weather control",
          "Player utilities",
        ],
        commands: [
          { command: "/sethome [name]", description: "Set a home location" },
          { command: "/home [name]", description: "Teleport to your home" },
          { command: "/delhome <name>", description: "Delete a home location" },
          { command: "/tpa <player>", description: "Request to teleport to a player" },
          { command: "/tpaccept", description: "Accept a teleport request" },
          { command: "/tpdeny", description: "Deny a teleport request" },
          { command: "/back", description: "Return to your previous location" },
          { command: "/spawn", description: "Teleport to the server spawn" },
        ],
      },
      {
        name: "ChillInventory",
        version: "v1.4",
        description: "Advanced inventory management with sorting and organization tools.",
        features: [
          "Automatic inventory sorting",
          "Chest organization",
          "Item search and filtering",
          "Inventory backups",
          "Quick stack and deposit",
        ],
        commands: [
          { command: "/sort", description: "Sort your current inventory" },
          { command: "/chestsort", description: "Sort the chest you're looking at" },
          { command: "/find <item>", description: "Find items in nearby containers" },
          { command: "/deposit", description: "Deposit items into nearby chests" },
          { command: "/invbackup", description: "Create a backup of your inventory" },
          { command: "/invrestore", description: "Restore your inventory from backup" },
        ],
      },
    ],
  },
  {
    id: "admin",
    name: "Administration",
    icon: Settings,
    plugins: [
      {
        name: "ChillAdmin",
        version: "v1.8",
        description: "Comprehensive administration tools for server management.",
        features: [
          "Player moderation tools",
          "Server monitoring",
          "Automated backups",
          "Performance optimization",
          "Logging and analytics",
        ],
        commands: [
          { command: "/kick <player> [reason]", description: "Kick a player from the server" },
          { command: "/ban <player> [reason]", description: "Ban a player from the server" },
          { command: "/tempban <player> <time> [reason]", description: "Temporarily ban a player" },
          { command: "/unban <player>", description: "Unban a player" },
          { command: "/mute <player> [time]", description: "Mute a player in chat" },
          { command: "/unmute <player>", description: "Unmute a player" },
          { command: "/warn <player> <reason>", description: "Issue a warning to a player" },
          { command: "/history <player>", description: "View a player's punishment history" },
        ],
      },
    ],
  },
]

export default function PluginsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            <Code className="w-4 h-4 mr-2" />
            Server Plugins
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Plugins Documentation</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Complete guide to all custom plugins on The Chilling SMP, including commands, features, and usage
            instructions.
          </p>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Wiki Home
            </Button>
          </Link>
        </div>
      </section>

      {/* Plugins Documentation */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="protection" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
              {pluginCategories.map((category) => {
                const IconComponent = category.icon
                return (
                  <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.name}</span>
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {pluginCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">{category.name}</h2>
                  <p className="text-muted-foreground">
                    {category.plugins.length} plugin{category.plugins.length !== 1 ? "s" : ""} in this category
                  </p>
                </div>

                <div className="grid gap-8">
                  {category.plugins.map((plugin, index) => (
                    <Card key={index} className="overflow-hidden">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-2xl flex items-center gap-3">
                              {plugin.name}
                              <Badge variant="outline">{plugin.version}</Badge>
                            </CardTitle>
                            <CardDescription className="text-base mt-2">{plugin.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Features */}
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Key Features</h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {plugin.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                                <span className="text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Commands */}
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Commands</h4>
                          <div className="space-y-3">
                            {plugin.commands.map((cmd, cmdIndex) => (
                              <div key={cmdIndex} className="bg-muted/50 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <code className="text-sm font-mono bg-primary/10 px-2 py-1 rounded text-primary">
                                    {cmd.command}
                                  </code>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => navigator.clipboard.writeText(cmd.command)}
                                  >
                                    <Copy className="w-4 h-4" />
                                  </Button>
                                </div>
                                <p className="text-sm text-muted-foreground">{cmd.description}</p>
                              </div>
                            ))}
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

      {/* Quick Reference */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Quick Reference</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5" />
                  Essential Commands
                </CardTitle>
                <CardDescription>Most commonly used commands across all plugins</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center">
                  <code className="text-sm">/claim</code>
                  <span className="text-sm text-muted-foreground">Protect your land</span>
                </div>
                <div className="flex justify-between items-center">
                  <code className="text-sm">/sethome</code>
                  <span className="text-sm text-muted-foreground">Set home location</span>
                </div>
                <div className="flex justify-between items-center">
                  <code className="text-sm">/balance</code>
                  <span className="text-sm text-muted-foreground">Check your money</span>
                </div>
                <div className="flex justify-between items-center">
                  <code className="text-sm">/tpa</code>
                  <span className="text-sm text-muted-foreground">Teleport to player</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ExternalLink className="w-5 h-5" />
                  Need Help?
                </CardTitle>
                <CardDescription>Resources for getting additional support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">If you need help with any plugin, try these options:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Use <code>/help [plugin]</code> in-game
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Ask in the community Discord
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Contact server staff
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
