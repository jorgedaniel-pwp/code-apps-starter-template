import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function ControlExamplesPage() {
  const [count, setCount] = useState(0)

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Control Examples
        </h1>
        <p className="text-muted-foreground">
          Interactive examples of all included shadcn/ui components.
        </p>
      </div>

      {/* Button Variants */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Button Variants</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Different button styles for various use cases
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Button className="w-full sm:w-auto">Default</Button>
          <Button variant="secondary" className="w-full sm:w-auto">Secondary</Button>
          <Button variant="outline" className="w-full sm:w-auto">Outline</Button>
          <Button variant="ghost" className="w-full sm:w-auto">Ghost</Button>
          <Button variant="destructive" className="w-full sm:w-auto">Destructive</Button>
          <Button variant="link" className="w-full sm:w-auto">Link</Button>
        </CardContent>
      </Card>

      {/* Button Sizes */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Button Sizes</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Available size variants for buttons
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-2">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">
            <span className="sr-only">Icon button</span>
            +
          </Button>
        </CardContent>
      </Card>

      {/* Counter Demo */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Interactive Counter</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Demonstrates button onClick handlers and React state
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button onClick={() => setCount((c) => c + 1)} className="w-full sm:w-auto">
            Count: {count}
          </Button>
          <Button variant="outline" onClick={() => setCount(0)} className="w-full sm:w-auto">
            Reset
          </Button>
        </CardContent>
      </Card>

      {/* Input Demo */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Form Inputs</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Styled input components with various types
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 sm:space-y-4">
          <Input type="text" placeholder="Text input..." />
          <Input type="email" placeholder="Email input..." />
          <Input type="password" placeholder="Password input..." />
          <Input type="number" placeholder="Number input..." />
          <Input disabled placeholder="Disabled input..." />
        </CardContent>
      </Card>

      {/* Dialog Demo */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Dialog Component</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Modal dialog with overlay, built with Radix UI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto">Open Dialog</Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] sm:w-full">
              <DialogHeader>
                <DialogTitle>Example Dialog</DialogTitle>
                <DialogDescription>
                  This is a modal dialog built with Radix UI primitives.
                  It includes focus trapping, keyboard navigation, and screen reader support.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-4">
                <Input placeholder="Enter your name..." />
                <Input type="email" placeholder="Enter your email..." />
              </div>
              <DialogFooter className="flex-col gap-2 sm:flex-row sm:gap-0">
                <Button variant="outline" className="w-full sm:w-auto">Cancel</Button>
                <Button className="w-full sm:w-auto">Save Changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Table Demo */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Data Table</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Responsive table that converts to cards on mobile
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Desktop table */}
          <div className="hidden sm:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">John Doe</TableCell>
                  <TableCell>john@example.com</TableCell>
                  <TableCell>Developer</TableCell>
                  <TableCell className="text-right">Active</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Jane Smith</TableCell>
                  <TableCell>jane@example.com</TableCell>
                  <TableCell>Designer</TableCell>
                  <TableCell className="text-right">Pending</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Bob Johnson</TableCell>
                  <TableCell>bob@example.com</TableCell>
                  <TableCell>Manager</TableCell>
                  <TableCell className="text-right">Inactive</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 sm:hidden">
            {[
              { name: "John Doe", email: "john@example.com", role: "Developer", status: "Active" },
              { name: "Jane Smith", email: "jane@example.com", role: "Designer", status: "Pending" },
              { name: "Bob Johnson", email: "bob@example.com", role: "Manager", status: "Inactive" },
            ].map((user) => (
              <div key={user.email} className="rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.status}</span>
                </div>
                <div className="text-sm text-muted-foreground">{user.email}</div>
                <div className="text-xs text-muted-foreground">{user.role}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Card Variants */}
      <Card>
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-base sm:text-lg">Card Component</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Flexible container for grouping related content
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Nested Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Cards can be nested inside other cards for complex layouts.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Another Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Use cards to group related information together.
              </p>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  )
}
