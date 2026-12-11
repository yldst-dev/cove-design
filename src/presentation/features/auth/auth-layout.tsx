import { LockKeyholeIcon } from "lucide-react"
import type { ReactNode } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/presentation/components/ui/card"
import { cn } from "@/presentation/lib/utils"

type AuthLayoutProps = {
  brand?: string
  title: string
  description: ReactNode
  children: ReactNode
  fullHeight?: boolean
}

export function AuthLayout({
  brand = "Cove Design Guide",
  title,
  description,
  children,
  fullHeight = true,
}: AuthLayoutProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center px-4 py-6",
        fullHeight && "min-h-svh py-12",
      )}
    >
      <div className="w-full max-w-sm">
        <div className="mb-4 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
          <LockKeyholeIcon className="size-4" />
          <span>{brand}</span>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </div>
    </div>
  )
}
