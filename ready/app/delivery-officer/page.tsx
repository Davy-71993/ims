"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getUserByRole } from "@/lib/auth"
import { DELIVERY_REQUESTS, type DeliveryRequest } from "@/lib/inventory-data"
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function DeliveryOfficerDashboard() {
  const router = useRouter()
  const [user, setUser] = useState(getUserByRole("delivery-officer"))
  const [showDetailsDialog, setShowDetailsDialog] = useState(false)
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryRequest | null>(null)
  const [filterStatus, setFilterStatus] = useState<DeliveryRequest["status"] | "all">("all")

  useEffect(() => {
    const role = sessionStorage.getItem("userRole")
    if (role !== "delivery-officer") {
      router.push("/")
    }
  }, [router])

  const handleLogout = () => {
    sessionStorage.removeItem("userRole")
    router.push("/")
  }

  // Filter deliveries
  const myDeliveries = DELIVERY_REQUESTS.filter((req) => req.deliveryOfficer === user.name || req.status === "approved")

  const filteredDeliveries =
    filterStatus === "all" ? myDeliveries : myDeliveries.filter((req) => req.status === filterStatus)

  // Statistics
  const approvedCount = myDeliveries.filter((r) => r.status === "approved").length
  const inTransitCount = myDeliveries.filter((r) => r.status === "in-transit").length
  const deliveredCount = myDeliveries.filter((r) => r.status === "delivered").length

  // Chart data
  const statusData = [
    { name: "Approved", value: approvedCount },
    { name: "In Transit", value: inTransitCount },
    { name: "Delivered", value: deliveredCount },
  ]

  const weeklyDeliveryData = [
    { day: "Mon", deliveries: 3 },
    { day: "Tue", deliveries: 5 },
    { day: "Wed", deliveries: 4 },
    { day: "Thu", deliveries: 6 },
    { day: "Fri", deliveries: 2 },
    { day: "Sat", deliveries: 1 },
    { day: "Sun", deliveries: 0 },
  ]

  const COLORS = ["#ea580c", "#3b82f6", "#10b981"]

  const getStatusColor = (status: DeliveryRequest["status"]) => {
    switch (status) {
      case "pending":
        return "bg-muted text-muted-foreground"
      case "approved":
        return "bg-primary/20 text-primary"
      case "in-transit":
        return "bg-accent/20 text-accent"
      case "delivered":
        return "bg-chart-3/20 text-chart-3"
      case "rejected":
        return "bg-destructive/20 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-secondary border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-secondary-foreground">IMS - Delivery Officer</h1>
                <p className="text-sm text-muted-foreground">Logistics & Transportation</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-semibold text-secondary-foreground">{user.name}</div>
                <div className="text-xs text-muted-foreground">Delivery Officer</div>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-7xl mx-auto">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Ready for Pickup</h3>
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <div className="text-3xl font-bold text-foreground">{approvedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Approved deliveries</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">In Transit</h3>
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
                />
              </svg>
            </div>
            <div className="text-3xl font-bold text-foreground">{inTransitCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently delivering</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Completed</h3>
              <svg className="w-5 h-5 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-3xl font-bold text-chart-3">{deliveredCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Successfully delivered</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Delivery Status Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Weekly Delivery Activity</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyDeliveryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="day" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Bar dataKey="deliveries" fill="#ea580c" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Deliveries */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-foreground">My Deliveries</h2>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as DeliveryRequest["status"] | "all")}
              className="px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="in-transit">In Transit</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDeliveries.map((delivery) => (
              <div key={delivery.id} className="bg-muted/30 border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{delivery.itemName}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{delivery.id}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(delivery.status)}`}>
                    {delivery.status.replace("-", " ").toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Quantity:</span>
                    <span className="font-semibold text-foreground">{delivery.quantity}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Requested:</span>
                    <span className="text-foreground">{delivery.requestedDate}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">By:</span>
                    <span className="text-foreground">{delivery.requestedBy}</span>
                  </div>
                </div>

                {delivery.notes && (
                  <div className="mb-4 p-2 bg-background rounded text-xs text-muted-foreground">
                    <span className="font-semibold">Note:</span> {delivery.notes}
                  </div>
                )}

                <div className="flex gap-2">
                  {delivery.status === "approved" && (
                    <button
                      onClick={() => {
                        setSelectedDelivery(delivery)
                        setShowDetailsDialog(true)
                      }}
                      className="flex-1 px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 text-sm font-medium"
                    >
                      Start Delivery
                    </button>
                  )}
                  {delivery.status === "in-transit" && (
                    <button
                      onClick={() => {
                        setSelectedDelivery(delivery)
                        setShowDetailsDialog(true)
                      }}
                      className="flex-1 px-3 py-2 bg-chart-3 text-primary-foreground rounded hover:bg-chart-3/90 text-sm font-medium"
                    >
                      Mark Delivered
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSelectedDelivery(delivery)
                      setShowDetailsDialog(true)
                    }}
                    className="px-3 py-2 bg-secondary text-secondary-foreground rounded hover:bg-secondary/90 text-sm font-medium"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredDeliveries.length === 0 && (
            <div className="text-center py-12">
              <svg
                className="w-16 h-16 text-muted-foreground mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p className="text-muted-foreground">No deliveries found</p>
            </div>
          )}
        </div>

        {/* Delivery Instructions */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Delivery Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Verify Items</h3>
                <p className="text-sm text-muted-foreground">
                  Check item condition and quantity before pickup from warehouse
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Update Status</h3>
                <p className="text-sm text-muted-foreground">Mark delivery as "In Transit" when leaving warehouse</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Secure Transport</h3>
                <p className="text-sm text-muted-foreground">
                  Follow safety protocols and secure items properly during transport
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">4</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Confirm Delivery</h3>
                <p className="text-sm text-muted-foreground">
                  Get signature confirmation and mark as delivered in system
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delivery Details Dialog */}
      {showDetailsDialog && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-foreground mb-4">Delivery Details</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Request ID:</span>
                <span className="text-sm font-mono text-foreground">{selectedDelivery.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Item:</span>
                <span className="text-sm font-semibold text-foreground">{selectedDelivery.itemName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Quantity:</span>
                <span className="text-sm text-foreground">{selectedDelivery.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <span className={`text-sm px-2 py-1 rounded font-semibold ${getStatusColor(selectedDelivery.status)}`}>
                  {selectedDelivery.status.replace("-", " ").toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Requested By:</span>
                <span className="text-sm text-foreground">{selectedDelivery.requestedBy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Date:</span>
                <span className="text-sm text-foreground">{selectedDelivery.requestedDate}</span>
              </div>
              {selectedDelivery.notes && (
                <div className="pt-2 border-t border-border">
                  <span className="text-sm text-muted-foreground block mb-1">Notes:</span>
                  <p className="text-sm text-foreground">{selectedDelivery.notes}</p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              {selectedDelivery.status === "approved" && (
                <button
                  onClick={() => setShowDetailsDialog(false)}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-medium"
                >
                  Start Delivery
                </button>
              )}
              {selectedDelivery.status === "in-transit" && (
                <button
                  onClick={() => setShowDetailsDialog(false)}
                  className="flex-1 px-4 py-2 bg-chart-3 text-primary-foreground rounded-lg hover:bg-chart-3/90 font-medium"
                >
                  Mark Delivered
                </button>
              )}
              <button
                onClick={() => setShowDetailsDialog(false)}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
