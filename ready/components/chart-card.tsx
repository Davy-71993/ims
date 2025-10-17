import type React from "react"
interface ChartCardProps {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}

export function ChartCard({ title, children, action }: ChartCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  )
}
