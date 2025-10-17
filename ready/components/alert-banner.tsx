import type React from "react"
interface AlertBannerProps {
  variant: "info" | "warning" | "error" | "success"
  title: string
  message?: string
  icon?: React.ReactNode
}

export function AlertBanner({ variant, title, message, icon }: AlertBannerProps) {
  const variantStyles = {
    info: "bg-accent/10 border-accent/30 text-accent",
    warning: "bg-destructive/10 border-destructive/30 text-destructive",
    error: "bg-destructive/10 border-destructive/30 text-destructive",
    success: "bg-chart-3/10 border-chart-3/30 text-chart-3",
  }

  return (
    <div className={`${variantStyles[variant]} border rounded-lg p-4`}>
      <div className="flex items-center gap-3">
        {icon}
        <div className="flex-1">
          <h3 className="font-semibold">{title}</h3>
          {message && <p className="text-sm mt-1 opacity-90">{message}</p>}
        </div>
      </div>
    </div>
  )
}
