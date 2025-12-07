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
import { OverviewPage } from "@/pages/overview"
import { ControlExamplesPage } from "@/pages/control-examples"
import { HowToUsePage } from "@/pages/how-to-use"
import { AccountsPage } from "@/pages/accounts"

function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("overview")

  const renderPage = () => {
    switch (currentPage) {
      case "accounts":
        return <AccountsPage />
      case "overview":
        return <OverviewPage onNavigate={setCurrentPage} />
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
      case "overview":
        return "Overview"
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
      case "overview":
      case "controls":
      case "how-to-use":
        return "Getting Started"
      default:
        return "Getting Started"
    }
  }

  return (
    <>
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
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="mx-auto max-w-4xl">
              {renderPage()}
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>

      {/* Portal container for Radix UI dropdowns - fixes Power Apps iframe issues */}
      <div
        id="radix-portal-container"
        className="fixed inset-0 pointer-events-none z-[9999]"
        style={{ isolation: 'isolate' }}
      />
    </>
  )
}

export default App
