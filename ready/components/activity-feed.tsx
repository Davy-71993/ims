
interface Activity {
  id: string
  action: string
  user: string
  timestamp: string
  details: string
}

interface ActivityFeedProps {
  activities: Activity[]
  maxItems?: number
}

export function ActivityFeed({ activities, maxItems = 5 }: ActivityFeedProps) {
  const displayActivities = activities.slice(0, maxItems)

  return (
    <div className="space-y-3">
      {displayActivities.map((activity) => (
        <div key={activity.id} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1 gap-2">
              <span className="font-semibold text-sm text-foreground truncate">{activity.action}</span>
              <span className="text-xs text-muted-foreground flex-shrink-0">{activity.timestamp}</span>
            </div>
            <p className="text-sm text-muted-foreground">{activity.details}</p>
            <p className="text-xs text-muted-foreground mt-1">by {activity.user}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
