import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

function CodeBlock({ children, title }: { children: string; title?: string }) {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      {title && (
        <div className="bg-muted px-4 py-2 border-b border-border">
          <span className="text-xs font-medium text-muted-foreground">{title}</span>
        </div>
      )}
      <pre className="p-4 overflow-x-auto bg-muted/50">
        <code className="text-sm">{children}</code>
      </pre>
    </div>
  )
}

export function HowToUsePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          How to Use
        </h1>
        <p className="text-muted-foreground">
          Learn how to connect to Dataverse and use each component in your application.
        </p>
      </div>

      {/* Dataverse Connection */}
      <Card>
        <CardHeader>
          <CardTitle>Dataverse Connection</CardTitle>
          <CardDescription>
            Connect your Code App to Dataverse to fetch and manage data from your Power Platform environment.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm font-medium mb-2">Prerequisites</p>
            <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
              <li>Power Platform CLI (PAC CLI) v1.46 or later</li>
              <li>A Dataverse environment with your data</li>
              <li>Appropriate permissions to access the environment</li>
            </ul>
          </div>
          <CodeBlock title="1. Install PAC CLI">{`# Windows (winget)
winget install Microsoft.PowerPlatformCLI

# macOS/Linux
dotnet tool install --global Microsoft.PowerPlatformCLI`}</CodeBlock>
          <CodeBlock title="2. Authenticate and select environment">{`# Authenticate to Power Platform
pac auth create

# Select your environment
pac env select -env https://your-org.crm.dynamics.com

# Verify connection
pac env who`}</CodeBlock>
          <CodeBlock title="3. Initialize as Code App">{`# Creates power.config.json
pac code init --displayName "Your App Name"`}</CodeBlock>
          <CodeBlock title="4. Add Dataverse data source">{`# This generates types and services in /generated/
pac code add-data-source -a dataverse -t account

# Add more tables as needed
pac code add-data-source -a dataverse -t contact`}</CodeBlock>
          <CodeBlock title="5. Run the app">{`# Starts both Vite and Power SDK server
npm run dev

# Open the URL provided by the Power SDK server
# in the same browser profile as your Power Platform tenant`}</CodeBlock>
          <CodeBlock title="6. Deploy to Power Platform">{`# Build for production
npm run build

# Push to Power Platform
pac code push

# View your app at make.powerapps.com`}</CodeBlock>
        </CardContent>
      </Card>

      {/* useAccounts Hook */}
      <Card>
        <CardHeader>
          <CardTitle>useAccounts Hook</CardTitle>
          <CardDescription>
            A React hook for fetching and managing Accounts data from Dataverse with CRUD operations.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import { useAccounts } from "@/hooks/use-accounts"`}</CodeBlock>
          <CodeBlock title="Basic Usage">{`function AccountsList() {
  const {
    accounts,      // Array of accounts
    loading,       // Loading state
    error,         // Error message if any
    refresh,       // Refetch accounts
    createAccount, // Create new account
    updateAccount, // Update existing account
    deleteAccount, // Delete account
  } = useAccounts()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <ul>
      {accounts.map((account) => (
        <li key={account.accountid}>{account.name}</li>
      ))}
    </ul>
  )
}`}</CodeBlock>
          <CodeBlock title="CRUD Operations">{`// Create a new account
const newAccount = await createAccount({
  name: "Acme Corp",
  telephone1: "+1 555-1234",
  emailaddress1: "contact@acme.com",
})

// Update an account
await updateAccount(accountId, {
  name: "Acme Corporation",
  telephone1: "+1 555-5678",
})

// Delete an account
await deleteAccount(accountId)

// Refresh the list
await refresh()`}</CodeBlock>
          <CodeBlock title="With Query Options">{`// Filter and sort accounts
const { accounts } = useAccounts({
  queryOptions: {
    filter: "statecode eq 0",      // Active accounts only
    orderBy: ["name asc"],         // Sort by name
    top: 50,                       // Limit to 50 records
    select: ["name", "telephone1"] // Select specific fields
  }
})`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Button */}
      <Card>
        <CardHeader>
          <CardTitle>Button</CardTitle>
          <CardDescription>
            A versatile button component with multiple variants and sizes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import { Button } from "@/components/ui/button"`}</CodeBlock>
          <CodeBlock title="Usage">{`// Default button
<Button>Click me</Button>

// With variants
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>
<Button variant="link">Link</Button>

// With sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>

// With onClick handler
<Button onClick={() => console.log('clicked')}>
  Click me
</Button>

// Disabled state
<Button disabled>Disabled</Button>`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Input */}
      <Card>
        <CardHeader>
          <CardTitle>Input</CardTitle>
          <CardDescription>
            A styled form input component that supports all HTML input types.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import { Input } from "@/components/ui/input"`}</CodeBlock>
          <CodeBlock title="Usage">{`// Basic input
<Input placeholder="Enter text..." />

// With type
<Input type="email" placeholder="Email..." />
<Input type="password" placeholder="Password..." />
<Input type="number" placeholder="Number..." />

// Controlled input
const [value, setValue] = useState("")

<Input
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>

// Disabled
<Input disabled placeholder="Disabled..." />`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Card */}
      <Card>
        <CardHeader>
          <CardTitle>Card</CardTitle>
          <CardDescription>
            A container component for grouping related content with header, content, and footer sections.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from "@/components/ui/card"`}</CodeBlock>
          <CodeBlock title="Usage">{`<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>
      Card description goes here.
    </CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here.</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Dialog */}
      <Card>
        <CardHeader>
          <CardTitle>Dialog</CardTitle>
          <CardDescription>
            A modal dialog component built with Radix UI, featuring focus trapping and keyboard navigation.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"`}</CodeBlock>
          <CodeBlock title="Usage">{`<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>
        Dialog description goes here.
      </DialogDescription>
    </DialogHeader>
    <div className="py-4">
      {/* Dialog body content */}
      <Input placeholder="Enter something..." />
    </div>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Table</CardTitle>
          <CardDescription>
            A set of table components for displaying tabular data with proper semantics.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table"`}</CodeBlock>
          <CodeBlock title="Usage">{`<Table>
  <TableCaption>A list of users.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
      <TableHead className="text-right">Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {users.map((user) => (
      <TableRow key={user.id}>
        <TableCell className="font-medium">
          {user.name}
        </TableCell>
        <TableCell>{user.email}</TableCell>
        <TableCell className="text-right">
          {user.status}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Sidebar */}
      <Card>
        <CardHeader>
          <CardTitle>Sidebar</CardTitle>
          <CardDescription>
            A collapsible navigation sidebar with icon mode, mobile support, and keyboard shortcuts.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"`}</CodeBlock>
          <CodeBlock title="Basic Structure">{`// In your main layout
<SidebarProvider>
  <AppSidebar />
  <main>
    <SidebarTrigger />
    {children}
  </main>
</SidebarProvider>`}</CodeBlock>
          <CodeBlock title="Sidebar Component">{`function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        {/* Logo or app name */}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Home">
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        {/* Footer content */}
      </SidebarFooter>
    </Sidebar>
  )
}`}</CodeBlock>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm font-medium mb-2">Keyboard Shortcut</p>
            <p className="text-sm text-muted-foreground">
              Press <kbd className="px-2 py-1 bg-background rounded border text-xs">Ctrl</kbd> + <kbd className="px-2 py-1 bg-background rounded border text-xs">B</kbd> to toggle the sidebar.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Theme Toggle */}
      <Card>
        <CardHeader>
          <CardTitle>Theme Toggle</CardTitle>
          <CardDescription>
            A theme provider and toggle component for dark mode support.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Import">{`import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"`}</CodeBlock>
          <CodeBlock title="Setup (main.tsx)">{`createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="app-theme">
      <App />
    </ThemeProvider>
  </StrictMode>,
)`}</CodeBlock>
          <CodeBlock title="Using the hook">{`function MyComponent() {
  const { theme, setTheme } = useTheme()

  return (
    <button onClick={() => setTheme("dark")}>
      Current theme: {theme}
    </button>
  )
}`}</CodeBlock>
          <CodeBlock title="Using ThemeToggle">{`// Just drop it anywhere in your app
<ThemeToggle />`}</CodeBlock>
        </CardContent>
      </Card>

      {/* Path Aliases */}
      <Card>
        <CardHeader>
          <CardTitle>Path Aliases</CardTitle>
          <CardDescription>
            Use the @ alias for clean imports from the src directory.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock title="Examples">{`// Instead of relative paths
import { Button } from "../../../components/ui/button"

// Use the @ alias
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-mobile"`}</CodeBlock>
        </CardContent>
      </Card>
    </div>
  )
}
