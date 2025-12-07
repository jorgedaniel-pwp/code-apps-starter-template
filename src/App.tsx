import { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar, type PageId } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { HomePage } from "@/pages/home"
import { ControlExamplesPage } from "@/pages/control-examples"
import { HowToUsePage } from "@/pages/how-to-use"
import { AccountsPage } from "@/pages/accounts"

function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("home")

  const renderPage = () => {
    switch (currentPage) {
      case "accounts":
        return <AccountsPage />
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "controls":
        return <ControlExamplesPage />
      case "how-to-use":
        return <HowToUsePage />
      default:
        return <AccountsPage />
    }
  }

  const getPageTitle = () => {
    switch (currentPage) {
      case "accounts":
        return "Accounts"
      case "home":
        return "Home"
      case "controls":
        return "Control Examples"
      case "how-to-use":
        return "How to Use"
      default:
        return "Accounts"
    }
  }

  const getParentSection = () => {
    switch (currentPage) {
      case "accounts":
        return "Dataverse"
      case "home":
      case "controls":
      case "how-to-use":
        return "Getting Started"
      default:
        return "Getting Started"
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <SidebarInset>
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-6" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <span className="text-muted-foreground">{getParentSection()}</span>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-medium">{getPageTitle()}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-4xl">
            {renderPage()}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App
