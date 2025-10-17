interface StatusBadgeProps {
  status: "in-stock" | "low-stock" | "out-of-stock" | "pending" | "approved" | "in-transit" | "delivered" | "rejected"
  size?: "sm" | "md"
}

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2 py-1 text-xs",
  }

  const statusColors = {
    "in-stock": "bg-primary/20 text-primary",
    "low-stock": "bg-destructive/20 text-destructive",
    "out-of-stock": "bg-muted text-muted-foreground",
    pending: "bg-muted text-muted-foreground",
    approved: "bg-primary/20 text-primary",
    "in-transit": "bg-accent/20 text-accent",
    delivered: "bg-chart-3/20 text-chart-3",
    rejected: "bg-destructive/20 text-destructive",
  }

  return (
    <span className={`${sizeClasses[size]} ${statusColors[status]} rounded font-semibold inline-block`}>
      {status.replace("-", " ").toUpperCase()}
    </span>
  )
}
