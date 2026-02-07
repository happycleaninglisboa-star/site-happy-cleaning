import type { ReactNode } from "react"

interface AdminPageLayoutProps {
  children: ReactNode
  maxWidth?: "4xl" | "6xl" | "7xl"
}

export function AdminPageLayout({ children, maxWidth = "6xl" }: AdminPageLayoutProps) {
  return (
    <div className="flex h-[calc(100vh-80px)]">
      <div className="flex-1 p-6 overflow-auto">
        <div className={`max-w-${maxWidth} mx-auto`}>{children}</div>
      </div>
    </div>
  )
}
