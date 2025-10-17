"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import {
  INVENTORY_ITEMS,
  type InventoryItem,
  DELIVERY_REQUESTS,
  getWarehouseById,
  type Warehouse,
} from "@/lib/inventory-data"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function WarehouseInventoryPage() {
  const router = useRouter()
  const params = useParams()
  const warehouseId = params.warehouseId as string

  const [userRole, setUserRole] = useState<string | null>(null)
  const [warehouse, setWarehouse] = useState<Warehouse | null>(null)
  const [showRequestDialog, setShowRequestDialog] = useState(false)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [filterCategory, setFilterCategory] = useState("all") // Declare filterCategory
  const [searchQuery, setSearchQuery] = useState("") // Declare searchQuery

  useEffect(() => {
    const role = sessionStorage.getItem("userRole")
    setUserRole(role)

    // Only allow super-admin and inventory-manager
    if (role !== "inventory-manager" && role !== "super-admin") {
      router.push("/")
      return
    }

    // Load warehouse data
    const warehouseData = getWarehouseById(warehouseId)
    if (!warehouseData) {
      router.push("/super-admin")
      return
    }
    setWarehouse(warehouseData)
  }, [router, warehouseId])

  const handleLogout = () => {
    sessionStorage.removeItem("userRole")
    router.push("/")
  }

  const handleBack = () => {
    if (userRole === "super-admin") {
      router.push("/super-admin")
    } else {
      router.push("/")
    }
  }

  if (!warehouse) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading warehouse...</p>
        </div>
      </div>
    )
  }

  // Filter items by warehouse location
  const warehouseItems = INVENTORY_ITEMS.filter((item) =>
    item.location.toLowerCase().includes(warehouse.name.toLowerCase()),
  )

  // Apply additional filters
  const filteredItems = warehouseItems.filter((item) => {
    const matchesCategory = filterCategory === "all" || item.category === filterCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const lowStockItems = warehouseItems.filter((item) => item.status === "low-stock" || item.status === "out-of-stock")

  // Chart data - Stock trend simulation
  const stockTrendData = [
    { month: "May", stock: 85 },
    { month: "Jun", stock: 78 },
    { month: "Jul", stock: 92 },
    { month: "Aug", stock: 88 },
    { month: "Sep", stock: 75 },
    { month: "Oct", stock: 82 },
  ]

  // Category stock data for this warehouse
  const categoryStockData = [
    { category: "Food", items: warehouseItems.filter((i) => i.category === "food").length },
    { category: "Fuel", items: warehouseItems.filter((i) => i.category === "fuel").length },
    { category: "Machinery", items: warehouseItems.filter((i) => i.category === "machinery").length },
    { category: "Parts", items: warehouseItems.filter((i) => i.category === "vehicle-parts").length },
    { category: "Tools", items: warehouseItems.filter((i) => i.category === "tools").length },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-secondary border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBack}
                className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-secondary-foreground">{warehouse.name}</h1>
                <p className="text-sm text-muted-foreground">{warehouse.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-semibold text-secondary-foreground">
                  {userRole === "super-admin" ? "Super Admin" : "Inventory Manager"}
                </div>
                <div className="text-xs text-muted-foreground">{warehouse.id}</div>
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
        {/* Warehouse Info Banner */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Warehouse Status</h3>
              <span
                className={`inline-block px-3 py-1 rounded text-sm font-semibold ${
                  warehouse.status === "active"
                    ? "bg-primary/20 text-primary"
                    : warehouse.status === "maintenance"
                      ? "bg-accent/20 text-accent"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {warehouse.status.toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Capacity</h3>
              <p className="text-lg font-bold text-foreground">
                {warehouse.currentUtilization} / {warehouse.capacity}
              </p>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{ width: `${(warehouse.currentUtilization / warehouse.capacity) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Total Items</h3>
              <p className="text-lg font-bold text-foreground">{warehouseItems.length}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Low Stock Alerts</h3>
              <p className="text-lg font-bold text-destructive">{lowStockItems.length}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Items in Stock</h3>
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div className="text-3xl font-bold text-foreground">{warehouseItems.length}</div>
            <p className="text-xs text-muted-foreground mt-1">In this warehouse</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Low Stock</h3>
              <svg className="w-5 h-5 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div className="text-3xl font-bold text-destructive">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Need restock</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Pending Requests</h3>
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div className="text-3xl font-bold text-foreground">
              {DELIVERY_REQUESTS.filter((r) => r.status === "pending").length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Stock Level Trend</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stockTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Line type="monotone" dataKey="stock" stroke="#ea580c" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Items by Category</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryStockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="category" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Bar dataKey="items" fill="#ea580c" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alerts */}
        {lowStockItems.length > 0 && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <h2 className="text-lg font-bold text-destructive">Low Stock Alerts</h2>
              </div>
              <button
                onClick={() => router.push(`/inventory/${warehouseId}/items`)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-medium text-sm"
              >
                Manage All Items
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lowStockItems.map((item) => (
                <div key={item.id} className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{item.name}</h3>
                      <p className="text-xs text-muted-foreground capitalize">{item.category.replace("-", " ")}</p>
                    </div>
                    <span className="px-2 py-1 bg-destructive/20 text-destructive text-xs rounded font-semibold">
                      LOW
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current:</span>
                    <span className="font-semibold text-destructive">
                      {item.quantity} {item.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Min Stock:</span>
                    <span className="font-semibold text-foreground">
                      {item.minStock} {item.unit}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedItem(item)
                      setShowRequestDialog(true)
                    }}
                    className="w-full mt-3 px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 text-sm font-medium"
                  >
                    Request Restock
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inventory Overview */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-foreground">Inventory Overview</h2>
              <p className="text-sm text-muted-foreground mt-1">Quick summary of warehouse items</p>
            </div>
            <button
              onClick={() => router.push(`/inventory/${warehouseId}/items`)}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              View All Items
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground">Food Items</h3>
                <span className="text-2xl font-bold text-primary">
                  {warehouseItems.filter((i) => i.category === "food").length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Total food supplies</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground">Fuel & Energy</h3>
                <span className="text-2xl font-bold text-primary">
                  {warehouseItems.filter((i) => i.category === "fuel").length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Fuel supplies</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground">Machinery</h3>
                <span className="text-2xl font-bold text-primary">
                  {warehouseItems.filter((i) => i.category === "machinery").length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Equipment & machinery</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground">Vehicle Parts</h3>
                <span className="text-2xl font-bold text-primary">
                  {warehouseItems.filter((i) => i.category === "vehicle-parts").length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Spare parts</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground">Tools</h3>
                <span className="text-2xl font-bold text-primary">
                  {warehouseItems.filter((i) => i.category === "tools").length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Hand & power tools</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground">Total Items</h3>
                <span className="text-2xl font-bold text-foreground">{warehouseItems.length}</span>
              </div>
              <p className="text-xs text-muted-foreground">All categories</p>
            </div>
          </div>
        </div>
      </main>

      {/* Request Restock Dialog */}
      {showRequestDialog && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-foreground mb-4">Request Restock</h3>
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-2">Item: {selectedItem.name}</p>
              <p className="text-sm text-muted-foreground mb-2">
                Current Stock: {selectedItem.quantity} {selectedItem.unit}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Minimum Stock: {selectedItem.minStock} {selectedItem.unit}
              </p>
            </div>
            <input
              type="number"
              placeholder="Quantity to request"
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary mb-4"
            />
            <textarea
              placeholder="Notes (optional)"
              rows={3}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowRequestDialog(false)}
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-medium"
              >
                Submit Request
              </button>
              <button
                onClick={() => setShowRequestDialog(false)}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
