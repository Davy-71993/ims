import type React from "react"
interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: React.ReactNode
  variant?: "default" | "warning" | "success" | "info"
}

export function StatCard({ title, value, description, icon, variant = "default" }: StatCardProps) {
  const variantColors = {
    default: "text-primary",
    warning: "text-destructive",
    success: "text-chart-3",
    info: "text-accent",
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-muted-foreground">{title}</h3>
        <div className={variantColors[variant]}>{icon}</div>
      </div>
      <div className="text-3xl font-bold text-foreground">{value}</div>
      <p className="text-xs text-muted-foreground mt-1">{description}</p>
    </div>
  )
}
