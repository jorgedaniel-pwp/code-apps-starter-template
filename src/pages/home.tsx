import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Blocks, BookOpen, Github } from "lucide-react"
import type { PageId } from "@/components/app-sidebar"

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-6">
      {/* Hero section */}
      <div className="text-center space-y-4 py-8 sm:py-12">
        <div className="flex justify-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground sm:size-20">
            <Blocks className="size-8 sm:size-10" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Power Apps Code Apps Starter
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground sm:text-lg">
          A production-ready template with Vite, React, shadcn/ui, and Tailwind CSS v4.
          Beautiful UI components, dark mode, and mobile-first responsive design out of the box.
        </p>
        <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-center">
          <Button size="lg" onClick={() => onNavigate("controls")}>
            <Blocks className="mr-2 size-4" />
            View Components
          </Button>
          <Button size="lg" variant="outline" onClick={() => onNavigate("how-to-use")}>
            <BookOpen className="mr-2 size-4" />
            How to Use
          </Button>
        </div>
      </div>

      {/* Features */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">shadcn/ui Components</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Pre-installed Button, Card, Input, Dialog, Table, and Sidebar components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Ready to use, beautifully designed, and fully accessible.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Tailwind CSS v4</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Latest Tailwind with modern CSS features and theme tokens
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Utility-first CSS with custom properties for theming.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Dark Mode</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              System preference detection with manual toggle
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Persisted to localStorage. Supports light, dark, and system modes.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Collapsible Sidebar</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Full-featured navigation sidebar with icon mode
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Keyboard shortcuts (Ctrl+B), mobile drawer, and tooltips.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Mobile-First</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Responsive design from 320px to desktop
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Touch-friendly targets, adaptive layouts, and off-canvas navigation.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">TypeScript</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Full type safety with strict mode enabled
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Catch errors at compile time and enjoy better DX with IntelliSense.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick start */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
          <CardDescription>Get up and running in minutes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted p-4 font-mono text-sm overflow-x-auto">
            <div className="text-muted-foreground"># Clone the template</div>
            <div>git clone [repository-url]</div>
            <div className="mt-2 text-muted-foreground"># Install dependencies</div>
            <div>npm install</div>
            <div className="mt-2 text-muted-foreground"># Start development server</div>
            <div>npm run dev</div>
          </div>
          <Button variant="outline" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 size-4" />
              View on GitHub
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
