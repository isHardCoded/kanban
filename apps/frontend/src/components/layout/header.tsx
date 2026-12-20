import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b bg-background px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1 size-7 rounded-md" />
        <span className="text-lg font-black">studio</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="xs" className="h-7 rounded-md px-2">
          Button
        </Button>
        <Button size="xs" className="h-7 rounded-md px-2">
          Button
        </Button>
      </div>
    </header>
  )
}
